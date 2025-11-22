
import Hero from "./(home)/Home/page.hero";
import Page_2 from "./Page_2/page.second";
import Project from "./Page_3/page.project";
import Skills from "./Page_4/page.skiils";
import Contact_me from "./Page_5/page.contact_me";

export default function Home() {
  return (
    <div className="home-container">
      
      <div className="home-content">
        <Hero />
        <Page_2/>
        <Project/>
        <Skills/>
        <Contact_me/>
      </div>
    </div>
  );
}
