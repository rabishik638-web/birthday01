import React, { useState } from "react";
import { Container, Row, Col, Card, Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./Home.css";



  // surprise button
const BackgroundAnimation = () => (
  <div className="animated-bg">
    <div className="gradient"></div>

    {Array.from({ length: 20 }).map((_, idx) => (
      <span
        key={idx}
        className="float-item"
        style={{
          left: `${Math.random() * 100}%`,
          animationDuration: `${8 + Math.random() * 10}s`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      >
        {Math.random() > 0.10 ? "❤️" : "🌸"}
      </span>
    ))}
  </div>
);

/* =========================
   HOME COMPONENT
========================= */
function Home() {
    const [bursts, setBursts] = useState([]);
  const [wish, setWish] = useState(null);

 const wishes = [
  
    {
      type: "image",
      value: "src/assets/4590b3dc4ff26d8a5141096f3d83665c.jpg",
    },
    { type: "text", value: "🌸 Stay happy always!" },
  ];

  const handleClick = (e) => {
    const newBurst = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
      size: 14 + Math.random() * 10,
    };

    setBursts((prev) => [...prev, newBurst]);

    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== newBurst.id));
    }, 1000);
  };

  // SURPRISE BUTTON
  const showWish = () => {
    const random = wishes[Math.floor(Math.random() * wishes.length)];
    setWish(random);
  };

  return (
    <div
      onClick={handleClick}
      style={{
        fontFamily: "Poppins, sans-serif",
        color: "#222",
        position: "relative",
        overflow: "hidden",
     
      }}
    >
      {/* BACKGROUND */}
      <BackgroundAnimation />

      {/* CLICK HEART BURSTS */}
      {bursts.map((b) => (
     <span
  key={b.id}
  className="burst-heart"
  style={{
    left: b.x,
    top: b.y,
    fontSize: b.size,
  }}
>
  💖
</span>
      ))}

      <Container>
        {/* HERO ANIMATION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        />

<Carousel 
  data-bs-theme="dark" 
  interval={2800} 
  controls={true}
  indicators={true}
  style={{
    width: "94%",
    margin: "45px auto",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)"
  }}
>
  {[
    {
      src: "/assets/IMG_20260705_102546.png", 
      caption: "",
      text: ""
    },
    {
      src: "/assets/IMG_20260705_102515.png",
      caption: "",
      text: ""
    },
    {
      src: "/assets/IMG_20260705_014749.png",
      caption: "",
      text: ""
    }
  ].map((slide, idx) => (
    <Carousel.Item key={idx}>
      <div style={{ position: "relative" }}>
        {/* Background Image with Ken Burns Effect */}
        <img
          className="d-block w-100 kenburns"
          src={slide.src}
          alt={slide.caption}
          style={{
            height: "500px",
            objectFit: "cover",
            filter: "brightness(75%) contrast(1.1)",
          }}
        />
        {/* Gradient Overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
         
        }}></div>
      </div>

      {/* Animated Caption */}
      <Carousel.Caption
        style={{
          animation: "fadeSlide 1s ease-out",
          padding: "22px 28px",
          borderRadius: "14px",
          backdropFilter: "blur(6px)",
          maxWidth: "700px",
          margin: "auto"
        }}
      >
        <h1 style={{
          fontSize: "38px",
          fontWeight: "900",
          color: "#efdd98ff",
          textTransform: "uppercase",
          letterSpacing: "2px",
          textShadow: "3px 3px 12px rgba(0,0,0,0.9)",
          animation: "slideFromLeft 1s ease-out"
        }}>
          {slide.caption}
        </h1>
        <p style={{
          fontSize: "20px",
          fontWeight: "500",
          color: "#E8F1FF",
          marginTop: "0px",
          lineHeight: "1.6",
          animation: "slideFromRight 1.2s ease-out"
        }}>
          {slide.text}
        </p>
      </Carousel.Caption>
    </Carousel.Item>
  ))}
</Carousel>

{/* Animations */}
<style>
{`
/* Ken Burns zoom animation */
.kenburns {
  animation: kenburnsZoom 8s ease-in-out infinite alternate;
}
@keyframes kenburnsZoom {
  from { transform: scale(1) translate(0,0); }
  to { transform: scale(1.12) translate(-15px, -15px); }
}

/* Caption Animations */
@keyframes fadeSlide {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes slideFromLeft {
  from { opacity: 0; transform: translateX(-80px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes slideFromRight {
  from { opacity: 0; transform: translateX(80px); }
  to { opacity: 1; transform: translateX(0); }
}
`}
</style>






          
        

        {/* Trending Items and Big Offer Zone */}
        <Row className="my-5 g-4 align-items-stretch">
          <Col xs={6} md={6}>
            <h4 className="fw-bold mb-4"></h4>
           <Row className="g-3">
  {[
    
    {
      img: "/assets/4590b3dc4ff26d8a5141096f3d83665c.jpg",
      name: "",
      price: "",
      link: "/more"
    },
    {
      img: "/assets/8229b80ffc1d5802b049db5e624eaf6c.jpg",
      name: "",
      price: "",
      link: "/more"
    }
  ].map((item, idx) => (
    <Col  xs={6} md={6} key={idx}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <Link to={item.link} style={{ textDecoration: "none", color: "inherit" }}>
          <Card className="border-0 shadow-sm rounded-3 h-100 hover-card">
            <Card.Img
              variant="top"
              src={item.img}
              className="rounded-top"
              style={{ height: "200px", objectFit: "cover" }}
            />
           
          </Card>
        </Link>
      </motion.div>
    </Col>
  ))}
</Row>

          </Col>

          <Col xs={6} md={6} className="d-flex align-items-stretch">
            <Card className="border-0 shadow-sm rounded-4 overflow-hidden w-100">
              <Row className="g-0 h-100">
                <Col xs={6} md={6} className="d-flex flex-column justify-content-center p-4 bg-light">
                  <div>
                    <center>
                 <h1> B</h1> 
                  <h1> I</h1> 
                   <h1> L</h1>
                     <h1> K</h1> 
                      <h1> I</h1> 
                     
                         <h1> E</h1> 
                          <h1> S</h1> 
</center>
                  </div>
                </Col>
                <Col xs={6}   md={6}>
                  <img
                    src="/assets/ChatGPT Image Jul 5, 2026, 02_09_35 AM.png"
                    alt="Offer"
                    className="img-fluid h-100 w-100"
                    style={{ objectFit: 'cover' }}
                  />
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
<br />
        {/* Reviews and Animated Product Highlights */}
       
           <div style={{ overflowX: "auto", width: "100%",height: "300px" }}>
  <div style={{ minWidth: "1000px" }}>
    <Card
      className="birthday-card border-0 shadow-lg"
      style={{
        borderRadius: "20px",
        overflow: "hidden",
        background:
          "linear-gradient(135deg,#fff5f7 0%,#ffe8f0 50%,#fff5f7 100%)",
      }}
    >
      <Row className="g-0 flex-nowrap align-items-center">
        {/* Left Image */}
        <Col xs={2}>
          <img
            src="/assets/IMG_20260705_014813 (1).png"
            alt="Birthday"
            className="birthday-img"
          />
        </Col>

        {/* Center */}
        <Col xs={8}>
          <div className="text-center p-4">

            <h1 className="birthday-title">
               HAPPY BIRTHDAY 
            </h1>

            <h3 className="birthday-subtitle">
              Wishing You Happiness, Love & Success
            </h3>

            <div className="birthday-icons">
              💖  🌸 
            </div>
          </div>
        </Col>

        {/* Right Image */}
        <Col xs={2}>
          <img
     
        src="/assets/IMG_20260705_014749.png"
            alt="Birthday"
            className="birthday-img"
          />
        </Col>
      </Row>
    </Card>
  </div>
</div>
                
           
          
        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mb-5"
        >
         
        </motion.div>
<br />
        {/* Additional Category Cards */}
       <Row className="my-5">
         
          {[
            {
      img: "/assets/ChatGPT Image Jul 5, 2026, 10_10_12 AM.png",
      title: "",
      link: ""
    },
    {
      img: "/assets/ChatGPT Image Jul 5, 2026, 10_07_34 AM.png",
      title: "",
      link: ""
    },
    {
      img: "/assets/ChatGPT Image Jul 5, 2026, 10_14_20 AM.png",
      title: "",
      link: ""
    },
          ].map((blog, idx) => (
            <Col xs={4} md={4} key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <Card className="shadow-sm border-0 rounded-3 mb-3">
                  <Card.Img src={blog.img} style={{ height: '300px', objectFit: 'cover' }} className="rounded-top" />
              
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>


<br />
       {/* Trending Items and Big Offer Zone (switched sides) */}
<Row className="my-5 g-4 align-items-stretch">
  {/* Big Offer Zone */}
  <Col xs={6} md={6} className="d-flex align-items-stretch">
    <Card className="border-0 shadow-sm rounded-4 overflow-hidden w-100">
      <Row className="g-0 h-100">
        <Col
          xs={6} md={6}
          className="d-flex flex-column justify-content-center p-4"
          style={{
            background: "linear-gradient(135deg, #f8f9fa, #e9ecef)",
          }}
        >
          <div>
        <h6 className="fw-bold mb-3" style={{ color: "#ff6b6b" }}>
        Allah is my strength and my peace
          </h6>
         
          </div>
        </Col>
        <Col xs={6} md={6}>
          <img
            src="/assets/Jul 5, 2026, 09_31_44 AM.png"
            alt="Offer"
            className="img-fluid h-100 w-100"
            style={{ objectFit: "cover" }}
          />
        </Col>
      </Row>
    </Card>
  </Col>

  {/* Trending Items */}
  <Col xs={6} md={6} className="d-flex flex-column">
    <h4 className="fw-bold mb-4"></h4>
    <Row className="g-3">
      {[
        {
          img: "/assets/ChatGPT Image Jul 5, 2026, 09_09_42 AM.png ",
          name: "",
          price: "",
          link: "",
        },
        {
          img: "/assets/ChatGPT Image Jul 5, 2026, 09_12_44 AM.png",
          name: "",
          price: "",
          link: "",
        },
      
      ].map((item, idx) => (
        <Col xs={6} md={6} key={idx}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: idx * 0.15,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
          >
            <Link
              to={item.link}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <Card
                className="border-0 shadow-sm rounded-3 h-100 transition-all"
                style={{
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 20px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 10px rgba(0,0,0,0.1)";
                }}
              >
                <Card.Img
                  variant="top"
                  src={item.img}
                  className="rounded-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <Card.Body className="text-center">
                  <Card.Title className="fw-semibold mb-1">
                    {item.name}
                  </Card.Title>
                  <Card.Text className="text-success fw-bold small">
                    {item.price}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Link>
          </motion.div>
        </Col>
      ))}
    </Row>
  </Col>
</Row>


        <br />
      
 
  
    
    <h1></h1>

        {/* Blog Articles */}
        <Row className="my-5">
         
          {[
            {
      img: "/assets/ChatGPT Image Jul 5, 2026, 09_22_08 AM.png",
      title: "",
      link: ""
    },
    {
      img: "/assets/ChatGPT Image Jul 5, 2026, 09_26_22 AM.png",
      title: "",
      link: ""
    },
    {
      img: "/assets/ChatGPT Image Jul 5, 2026, 09_37_09 AM.png",
      title: "",
      link: ""
    },
          ].map((blog, idx) => (
            <Col xs={4} md={4} key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <Card className="shadow-sm border-0 rounded-3 mb-3">
                  <Card.Img src={blog.img} style={{ height: '300px', objectFit: 'cover' }} className="rounded-top" />
              
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

      </Container>

      {/* Footer */}
     <footer
  style={{
    background: "linear-gradient(135deg, #ff758c, #ff7eb3)",
    color: "#fff",
    padding: "30px 0",
    marginTop: "60px",
    borderTopLeftRadius: "30px",
    borderTopRightRadius: "30px",
    boxShadow: "0 -5px 20px rgba(0,0,0,0.15)",
  }}
>
  <Container>
    <div className="text-center">
      <h4 style={{ fontWeight: "bold" }}>
        🎂 Happy Birthday! 🎉
      </h4>

      <p style={{ margin: "10px 0", fontSize: "16px" }}>
        Wishing you a day filled with love, laughter, happiness, and unforgettable moments. ❤️
      </p>

      <hr style={{ borderColor: "rgba(255,255,255,0.3)" }} />

      <p className="mb-0">
        © {new Date().getFullYear()} Made with ❤️ for Someone Special,
      </p>
      <p>dedicated and created by " ABISHIK " ❤️</p>
    </div>
  </Container>
</footer>

     </div>
  );
}

export default Home;
