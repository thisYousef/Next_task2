import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className="container">
          <h1 className="display-4 fw-bold responsive-text">Demo App</h1>
          <p className="lead responsive-text">A modern web application with secure authentication and data management.</p>
          <Link href="/register" className="btn btn-primary btn-lg">Get Started</Link>
        </div>
      </section>
      <section className={styles.features}>
        <div className="container">
          <h2 className="text-center mb-5">Features</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <h5 className="card-title">Secure Authentication</h5>
                  <p className="card-text">JWT-based login and registration with password hashing for maximum security.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <h5 className="card-title">Data Management</h5>
                  <p className="card-text">Efficient data handling with MongoDB and Mongoose for scalable applications.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <h5 className="card-title">Responsive Design</h5>
                  <p className="card-text">Mobile-first design using Bootstrap for seamless experience across all devices.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
