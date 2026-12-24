
import Card from "react-bootstrap/Card";


function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone, my name is <span className="purple">Emili Robles </span>
            and I'm from <span className="purple"> Chicago, IL.</span>
            <br />
            <br />
            I've grown up in the city of Chicago my entire life and coming from a low-income background while also having the responsibility of being a first-generation student, there's been a lot of struggles that I've faced without knowing what resources could've been available to me. 
            I knew I had to make a change by getting my Bachelor's degree and getting a good job to help support my family but throughout this journey, I joined clubs, non-profit orgranizations, and research labs that made me
            realize that I wanted to expand outside of my own personal goals in succeeding in the tech sector but also helping use technology for good. 
            <br />
            <br />
            With how fast technology is advancing and how little regulation there is surrounding it, I want to be able to learn and involve myself in projects that help teach the public
            the dangers of technology and how to use it responsibly. Not only that, but I also strive to help minority communities that are being affected, whether it's through
            government programs that are using AI to make decisions that affect their lives or through the use of technology in their daily lives.
            <br />
            <br />
            I also love learning about the outside affects from technology and seeing how policy plays a role in the process by understanding how our society is under our current government.
            I've been trying to learn more about this by being a data reporter analyst for the Decision Desk HQ, a non-profit organization that helps provide accurate election results to the 
            public and also helps educate the public on how to understand election results and how to read them.
            <br />
            <br />
            Realistically, I could have stayed in my comfort zone and climbed the corporate ladder, but by placing myself to get my M.S. in Data Science for Public Policy, I truly hope
            to be able to learn about how I can use my technical skills at a civic tech institution or a tech for social good oriented organization to help make a change in the world.
            </p>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Be the change for your community"{" "}
          </p>
          <footer className="blockquote-footer">Emili</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
