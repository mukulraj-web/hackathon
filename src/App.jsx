
import { useState } from "react";
import Nav from "./Nav";
import './app.css'
function Post({ posts, setPosts }) {

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const data = {
      text: formData.get("text"),
      location: formData.get("location"),
      phone: formData.get("phone")
    };

    setPosts(prev => [...prev, data]);

    e.target.reset();
  };

  return (
    <div>
      <style>
        input {
          
        }
      </style>
      
    <form className="formtag" onSubmit={handleSubmit} style={{height:"",paddingTop:"20px", paddingBottom:"20px", paddingLeft:"10px", paddingRight:"10px", background:"#F4CEFF", display:"flex", justifyContent:"space-between"}}>
      <input type="text" name="text" placeholder="enter text..." style={{border:"none", borderRadius:"10px", height:"30px"}}/>

      <select name="location" style={{border:"none", borderRadius:"10px", height:"30px", border:"none"}}>
        <option value="patna">Patna</option>
        <option value="jamui">Jamui</option>
        <option value="aara">Aara</option>
        <option value="buxar">Buxar</option>
      </select>

      <input type="number" name="phone" placeholder="Enter number" style={{border:"none", borderRadius:"10px", height:"30px"}} />

      <button type="submit" style={{border:"none", borderRadius:"10px", height:"30px", background:"red"}}>Submit</button>
    </form>
    </div>
  );
}
function Card({ posts }) {
  return (
    <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    padding: "10px",
  }}
>
  {posts.map((post, index) => (
    <div
      key={index}
      style={{
        height: "200px",
        background: "#FF9E20",
        padding: "20px",
        borderRadius: "20px",
      }}
    >
      <h3>{post.text}</h3>
      <p>Contact: {post.phone}</p>
      <p>Location: {post.location}</p>
      <img src={post.img} alt="image" style={{height:"80px"}}  />
    </div>
  ))}
</div>
  );
}

function App() {
  const [posts, setPosts] = useState([]);
  const newData = [
  {
    "text": "Overproduced cooked rice and lentils",
    "location": "Patna Sahib Station Road, Sampatchak",
    "phone": "+91-98765-43210",
    "img":"p1.jpg"
  },
  {
    "text": "Unsold fresh vegetables and dairy",
    "location": "Bypass Chowk, Sampatchak",
    "phone": "+91-87654-32109",
    "img":"p2.jpg"
  },
  {
    "text": "Excess buffet items and pastries",
    "location": "Zero Mile Chowk, Patna (Near Sampatchak)",
    "phone": "+91-76543-21098",
    "img" :"p3.jpg"
  },
  {
    "text": "Spoiled produce from local market",
    "location": "Kacchi Dargah Market, Sampatchak",
    "phone": "+91-65432-10987",
    "img":"p9.jpg"
  },
  {
    "text": "Expired canned goods and packed snacks",
    "location": "Gaurichak Main Road, Sampatchak",
    "phone": "+91-95432-10987",
    "img":"p5.jpg"
  },
  {
    "text": "Blemished fruits and wilted greens",
    "location": "Sohagi Mor Market, Sampatchak",
    "phone": "+91-84321-09876",
    "img":"p6.jpg"
  },
  {
    "text": "Surplus wedding party catering food",
    "location": "Ramkrishna Nagar, Patna (Near Sampatchak)",
    "phone": "+91-73210-98765",
    "img":"p7.jpg"
  },
  {
    "text": "Leftover bakery dough and stale bread",
    "location": "Jaganpura Road, Sampatchak",
    "phone": "+91-62109-87654",
    "img":"p8.jpg"
  },
  {
    "text": "Damaged grain sacks from storage",
    "location": "Fatuha Road Industrial Area, Sampatchak",
    "phone": "+91-91098-76543",
    "img":"p9.jpg"
  }
]



  return (
    <>
      <Nav />
      <Post posts={posts} setPosts={setPosts} />
      <Card posts={posts} />
      <Card  posts={newData}/>
      <div style={{padding:"10px", background:"#215E61"}}>
        Copyright, Privacy Policy, and Terms of Service <br />
        © 2026 [Your Name/Company]. Designed and built with care. <br />
        [donateFood@gmail.com] | [467685468587][www.privacy] 
      </div>
    </>
  );
}
export default App