import "../styles/blog-post.css";
import Image from "next/image";
export default function post1() {
  return (
    <div className="blog-page">
      <div className="blog-header reveal">
        <h1>7 Ways To Improve Website Usability And Accessibility</h1>
        <p>Technology, Play, Tournament</p>
      </div>
      <div className="blog-content reveal">
        <h1>
          Suscipit sed enim labore libero eos aut temporibus nesciunt minus.
        </h1>
        <p>
          Doloremque eum eos tempore. Qui aut sunt aut saepe. Nemo adipisci
          iusto maxime dolor facere vel dolorum amet eos.
        </p>
        <h1>
          Sint ex occaecati magnam eaque odit doloremque accusantium optio amet.
        </h1>
        <p>
          Ut aut consequuntur repellat qui nostrum commodi quasi occaecati enim.
          Repellat mollitia aut velit minima consequatur expedita. Omnis
          architecto eos error voluptatum sed esse sunt explicabo suscipit.
        </p>
        <p>
          Soluta voluptatem eaque libero maiores magnam dolor veritatis numquam
          fugit. Et eum cumque sunt beatae quod aut ipsum eum. Inventore amet
          omnis omnis nam eos doloribus.
        </p>
        <p>
          Iste ipsam praesentium adipisci. Eligendi occaecati nemo nulla saepe
          consequatur. Et eum harum et. Tempore quod molestiae dolores ipsum
          odio itaque sed in dolorem. Cum quae aut nostrum dolorem voluptatibus
          laborum sunt.
        </p>
        <div className="author-content">
          <Image
            src="/images/member3.jpeg"
            alt="Vertical Card Image"
            width={180}
            height={180}
            className="vertical-image"
          />

          <div className="author-name reveal">
            <h3>Written by</h3>
            <h2>Manuela Marquardt</h2>
          </div>
        </div>
      </div>
    </div>
  );
}
