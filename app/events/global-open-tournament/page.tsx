import "./global.css";
import Link from "next/link";
export default function global() {
  return (
    <div className="Global-page">
      <div
        className="header-container1"
        style={{ backgroundImage: 'url("/images/eventbackground2.jpeg")' }}
      >
        <div className="text-container1">
          <p> MAY 18, 2021</p>
          <h1>Global Open Tournament</h1>
          <div className="buttons">
            <Link href="/aut/sign-up" className="button1">
              SIGN UP
            </Link>
            <Link href="/" className="button2">
              ADD TO CALENDER
            </Link>
          </div>
        </div>
      </div>
      <div className="event-content">
        <h1>About the event</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, but I do not
          fall into the time of the emod labor and obesity. In order for your
          pardon, any exercise any nostrud of labor, except that the aliquip
          from the advantage of the problem. Homework autem irretur pain in
          criticizing the the pleasure of the pain of football he wishes to be a
          hair, he may flee, there is no birth. Excepteur are blacks he desires
          not to be, they are in the fault of those who are the duties of the
          soul, that is, they cease to soften the snacks.
        </p>
      </div>
    </div>
  );
}
