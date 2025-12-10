
import image from "./image/mountain.jpg"

function App() {
  const personName ="EYE";
  const description ="A passionate developer who loves building web applications and exploring new technologies.";
     
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100"
    style={{backgroundColor:"#f2f2f2"}}>
    
    <div className="text-center"
    style={{
      width: "350px",
      border:"2px solid #333",
      backgroundColor: "white",
      borderRadius: "15px",
      padding: "20px",
    }} >

    <img src={image}
    alt="Profile"
    style={{ 
      width:"120px",
      height:"120px",
      borderRadius:"50%",
      marginBottom:"15px"
    }}
    />

    <h2>{personName}</h2>
    <p>{description}</p>

    <img src="https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE="
    alt="External"
           style={{ width: "100%", 
            borderRadius: "10px", 
            marginTop: "10px" }}
        />
        </div>
        </div>


  )
}


export default App;