import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import './profile.css';
import { Calendar } from 'react-big-calendar'; // We have fixed Calendar import earlier
import { dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns'; // Import date-fns
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Line } from 'react-chartjs-2'; // Import chartjs-2
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

// Register the required chart components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const locales = {
  'en-US': require('date-fns/locale/en-US'),
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const Profile = () => {
  const [userInfo, setUserInfo] = useState({});
  const [jobCounts, setJobCounts] = useState({
    applied: 0,
    interview: 0,
    offer: 0,
    rejected: 0,
  });
  const [error, setError] = useState('');
  const [jobs, setJobs] = useState([]);
  const [events, setEvents] = useState([]);
  const [jobMetrics, setJobMetrics] = useState([]);

  useEffect(() => {
    const fetchUserData = async () => {
      const userEmail = localStorage.getItem('userEmail');

      // Get user ID from usersData table
      const { data: userData, error: userError } = await supabase
        .from('usersData')
        .select('id, email, role')
        .eq('email', userEmail)
        .single();

      if (userError || !userData) {
        setError('User not found.');
        return;
      }
      setUserInfo(userData);
      fetchJobData(userData.id);
    };

    const fetchJobData = async (userId) => {
      const { data: jobs, error: jobError } = await supabase
        .from('jobs')
        .select('status, created_at')
        .eq('user_id', userId);

      if (jobError) {
        setError(jobError.message);
        return;
      }

      // Count job states
      const counts = {
        applied: 0,
        interview: 0,
        offer: 0,
        rejected: 0,
      };

      // Create events for the calendar
      const calendarEvents = jobs.map((job) => ({
        title: job.status,
        start: new Date(job.created_at),
        end: new Date(job.created_at),
        status: job.status,
      }));

      setEvents(calendarEvents);

      jobs.forEach((job) => {
        if (counts[job.status] !== undefined) {
          counts[job.status] += 1;
        }
      });

      setJobCounts(counts);
      setJobs(jobs);
    };

    fetchUserData();
  }, []);

  // Chart Data Preparation for Job Metrics
  const chartData = {
    labels: ['Applied', 'Interview', 'Offer', 'Rejected'], // Job states
    datasets: [
      {
        label: 'Job Applications',
        data: [
          jobCounts.applied,
          jobCounts.interview,
          jobCounts.offer,
          jobCounts.rejected,
        ], // Count values
        fill: false,
        borderColor: 'rgba(75,192,192,1)',
        tension: 0.1,
      },
    ],
  };

  return (
    <div className="profile-page">
      <h1 className="profile-title">Profile</h1>
      

      {error && <div className="error-container">{error}</div>}

      <div className="profile-info">
        <p><strong>ID:</strong> {userInfo.id}</p>
        <p><strong>Email:</strong> {userInfo.email}</p>
        <p><strong>Role:</strong> {userInfo.role}</p>
      </div>

      <div className="subheading">Application Metrics</div>

      <div className="job-stats-summary">
        <div className="stat-box">
          <h3>Applied</h3>
          <span>{jobCounts.applied}</span>
        </div>
        <div className="stat-box">
          <h3>Interview</h3>
          <span>{jobCounts.interview}</span>
        </div>
        <div className="stat-box">
          <h3>Offer</h3>
          <span>{jobCounts.offer}</span>
        </div>
        <div className="stat-box">
          <h3>Rejected</h3>
          <span>{jobCounts.rejected}</span>
        </div>
      </div>

      <div className="chart-container">
        <h2>Job Application Status Over Time</h2>
        <Line data={chartData} options={{ responsive: true }} />
      </div>

      <div className="subheading">Job Application Calendar</div>
      <div className="calendar-container">
        <Calendar
          localizer={localizer}  // Use the `date-fns` localizer
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 500, margin: '30px' }}
        />
      </div>
    </div>
  );
};

export default Profile;
