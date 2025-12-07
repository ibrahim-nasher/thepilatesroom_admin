// pages/404.tsx
"use client"

import { useRouter } from "next/navigation";

const OopsPage = () => {
    const router = useRouter();
  return (
    <div className="container">
      <h1>Oops! Page Not Found</h1>
      <p>It seems you&apos;ve stumbled upon a page that doesn&apos;t exist or expired.</p>
      <p>
        Let&apos;s get back to{' '}
        <a onClick={()=>router.push('/')}>
          home
        </a>{' '}
        and continue our journey.
      </p>
      {/* You can add additional styling or elements as needed */}
      <style jsx>{`
        .container {
          margin: 0 auto;
          text-align: center;
          padding: 50px;
          color: #333;
        }

        h1 {
          font-size: 2em;
          color: #d9534f;
          margin-bottom: 10px;
        }

        p {
          font-size: 1.2em;
          color: #777;
          margin-top: 10px;
        }

        a {
          color: #5bc0de;
          text-decoration: none;
          font-weight: bold;
        }

        a:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default OopsPage;
