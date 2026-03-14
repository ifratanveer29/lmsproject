import React from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import '../../styles/Dashboard.css';

/**
 * Admin Analytics Page
 * Displays platform analytics and insights
 */

const AdminAnalytics = () => {
  // Mock analytics data
  const analyticsData = {
    userGrowth: [
      { month: 'Jan', students: 150, instructors: 20 },
      { month: 'Feb', students: 200, instructors: 25 },
      { month: 'Mar', students: 280, instructors: 30 },
      { month: 'Apr', students: 350, instructors: 35 },
      { month: 'May', students: 420, instructors: 40 },
      { month: 'Jun', students: 500, instructors: 45 }
    ],
    coursePopularity: [
      { name: 'Web Development', enrollments: 150 },
      { name: 'Data Science', enrollments: 120 },
      { name: 'Programming', enrollments: 100 },
      { name: 'Design', enrollments: 80 },
      { name: 'Business', enrollments: 70 }
    ]
  };

  return (
    <div style={styles.container}>
      <DashboardSidebar />
      <div style={styles.content}>
        <div style={styles.header}>
          <h1>Analytics & Reports</h1>
          <p>Platform usage insights and statistics</p>
        </div>

        <div className="grid grid-2">
          <section style={styles.chartCard}>
            <h3>📈 User Growth Trend</h3>
            <div style={styles.chart}>
              {analyticsData.userGrowth.map((data, idx) => (
                <div key={idx} style={styles.chartBar}>
                  <div style={styles.barLabel}>{data.month}</div>
                  <div style={styles.barContainer}>
                    <div style={{
                      ...styles.bar,
                      height: `${(data.students / 500) * 200}px`,
                      backgroundColor: '#3498db'
                    }} title={`${data.students} students`} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={styles.chartCard}>
            <h3>📊 Course Popularity</h3>
            <div style={styles.coursePopularityList}>
              {analyticsData.coursePopularity.map((course, idx) => (
                <div key={idx} style={styles.popularityItem}>
                  <div style={styles.popularityName}>{course.name}</div>
                  <div style={styles.popularityBar}>
                    <div style={{
                      ...styles.popularityFill,
                      width: `${(course.enrollments / 150) * 100}%`
                    }} />
                  </div>
                  <div style={styles.popularityCount}>{course.enrollments}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section style={styles.section}>
          <h3>📋 Key Metrics</h3>
          <div className="grid grid-4">
            <div style={{...styles.metricCard, borderColor: '#3498db'}}>
              <div style={styles.metricValue}>2,150</div>
              <div style={styles.metricLabel}>Total Students</div>
              <div style={styles.metricChange}>↑ 12% this month</div>
            </div>
            <div style={{...styles.metricCard, borderColor: '#27ae60'}}>
              <div style={styles.metricValue}>85%</div>
              <div style={styles.metricLabel}>Completion Rate</div>
              <div style={styles.metricChange}>↑ 3% improvement</div>
            </div>
            <div style={{...styles.metricCard, borderColor: '#e74c3c'}}>
              <div style={styles.metricValue}>4.2/5</div>
              <div style={styles.metricLabel}>Avg Course Rating</div>
              <div style={styles.metricChange}>Based on 2.5K reviews</div>
            </div>
            <div style={{...styles.metricCard, borderColor: '#f39c12'}}>
              <div style={styles.metricValue}>$450K</div>
              <div style={styles.metricLabel}>Revenue</div>
              <div style={styles.metricChange}>↑ 25% YoY growth</div>
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <h3>💡 Insights</h3>
          <div style={styles.insightsList}>
            <div style={styles.insightItem}>
              <h4>👥 User Growth</h4>
              <p>Student enrollment has grown 35% in the last 6 months. Web Development remains the most popular course category.</p>
            </div>
            <div style={styles.insightItem}>
              <h4>📚 Course Engagement</h4>
              <p>Average course completion time is 8-10 weeks. Students who complete 50% of lessons are 90% likely to finish the course.</p>
            </div>
            <div style={styles.insightItem}>
              <h4>⭐ Quality Metrics</h4>
              <p>Instructor quality remains high with average rating of 4.2/5. Regular updates and feedback improve course ratings by 0.5 points.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'grid',
    gridTemplateColumns: '250px 1fr',
    gap: '30px',
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '40px 20px'
  },
  content: {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '30px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
  },
  header: {
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '2px solid #ecf0f1'
  },
  chartCard: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    borderLeft: '4px solid #667eea'
  },
  chart: {
    display: 'flex',
    gap: '10px',
    alignItems: 'flex-end',
    height: '200px',
    marginTop: '15px'
  },
  chartBar: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  barContainer: {
    width: '100%',
    height: '160px',
    backgroundColor: '#ecf0f1',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: '5px'
  },
  bar: {
    width: '70%',
    borderRadius: '4px 4px 0 0',
    transition: 'all 0.3s ease'
  },
  barLabel: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#7f8c8d'
  },
  coursePopularityList: {
    marginTop: '15px'
  },
  popularityItem: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
    marginBottom: '15px'
  },
  popularityName: {
    width: '150px',
    fontSize: '12px',
    fontWeight: '600'
  },
  popularityBar: {
    flex: 1,
    height: '20px',
    backgroundColor: '#ecf0f1',
    borderRadius: '10px',
    overflow: 'hidden'
  },
  popularityFill: {
    height: '100%',
    backgroundColor: '#667eea'
  },
  popularityCount: {
    width: '40px',
    textAlign: 'right',
    fontSize: '12px',
    fontWeight: '600'
  },
  section: {
    marginTop: '30px'
  },
  metricCard: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    borderLeft: '4px solid',
    textAlign: 'center'
  },
  metricValue: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: '8px'
  },
  metricLabel: {
    color: '#7f8c8d',
    fontSize: '12px',
    fontWeight: '600',
    marginBottom: '8px'
  },
  metricChange: {
    fontSize: '11px',
    color: '#27ae60'
  },
  insightsList: {
    display: 'grid',
    gap: '15px',
    marginTop: '15px'
  },
  insightItem: {
    backgroundColor: '#f9f9f9',
    padding: '15px',
    borderRadius: '8px',
    borderLeft: '4px solid #667eea'
  }
};

export default AdminAnalytics;
