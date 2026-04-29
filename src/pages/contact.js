import styles from "../styles/contact.module.css";
import Navbar from "@/components/Navbar";
export default function Contact() {
  return (
    <div className={styles.container}>
      <Navbar/>
      <h1>Contact Us</h1>

      <form className={styles.form}>
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message"></textarea>
        <button type="submit">Send</button>
      </form>
    </div>
  );
}