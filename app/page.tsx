export default function Home() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '2rem',
      background: 'linear-gradient(to bottom right, #667eea 0%, #764ba2 100%)',
      color: 'white',
    }}>
      <div style={{
        maxWidth: '600px',
        textAlign: 'center',
      }}>
        <h1 style={{
          fontSize: '3rem',
          marginBottom: '1rem',
          fontWeight: 'bold',
        }}>
          👋 Hi, I&apos;m Shajul Islam
        </h1>
        
        <div style={{
          fontSize: '1.25rem',
          lineHeight: '1.8',
          marginTop: '2rem',
        }}>
          <p style={{ marginBottom: '1rem' }}>
            👀 I&apos;m interested in web development and modern technologies
          </p>
          <p style={{ marginBottom: '1rem' }}>
            🌱 I&apos;m currently learning Next.js and React
          </p>
          <p style={{ marginBottom: '1rem' }}>
            💞️ I&apos;m looking to collaborate on open source projects
          </p>
          <p style={{ marginBottom: '1rem' }}>
            📫 How to reach me: Check out my GitHub profile
          </p>
        </div>

        <div style={{
          marginTop: '3rem',
          padding: '1.5rem',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '8px',
          backdropFilter: 'blur(10px)',
        }}>
          <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>
            ✨ This site is powered by Next.js and monitored with Vercel Speed Insights
          </p>
        </div>
      </div>
    </main>
  )
}
