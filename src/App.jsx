import { useState } from 'react'
import './App.css'
import Input from './components/input'
import { FaRegStar, FaStar } from "react-icons/fa";

function App() {
  const [feedback, setFeedback] = useState({});
  const [start, setStart] = useState(0);
  const [state, setState] = useState(0);
  const [list,setList]=useState([]);

  const handelChange = (e) => {
    const { name, value } = e.target;
    setFeedback({ ...feedback, [name]: value});
  }
  const handelClick = (i)=>{
    setStart(i+1);
  }
  const handelform=(e)=>{
    e.preventDefault();
    let newList=[...list,{...feedback,star:start}];
    setList(newList);
    setFeedback({});
    setStart(0);
  }

  console.log(start);
  console.log(state);  
  console.log(feedback);  
  console.log(list);  

  return (
    <>
      <h1>Give FeedBack</h1>
      <div className="form-container">
        <form action="" method='post' onSubmit={handelform}>
          <label htmlFor="user">UserName:</label>
          <br />
          <Input type="text" name='username' data={feedback} handelChange={handelChange} placholder="Enter Your Name" />
          <br />
          <label htmlFor="rating">Rating:</label>
          <br />
          <div className="star-rating">
            {
              [...Array(5)].map((set, i) => {
                return (
                  <FaRegStar
                    key={i}
                    color={start > i || state > i ? 'gold' : 'black'}
                    size="25px"
                    onMouseOver={()=> setState(i+1)}
                    onMouseLeave={()=> setState(0)}
                    onClick={()=> handelClick(i)}
                    style={{ cursor: 'pointer' }}
                  />
                )
              })
            }
          </div>
          <br />
          <label htmlFor="user">Your Review:</label>
          <br />
          <Input type="text" name='review' data={feedback} handelChange={handelChange} placholder="Enter Your Review" />
          <br />
          <button type='submit'>Submit</button>
        </form>
      </div>
      <br />
      <br />
      <br />
      <h1 className="reviews-section">Reviews...</h1>
      {
        list.map((re,i)=>{
          return(
            <div className="review-card" key={i}>
              <span>By : {re.username}</span>
              <div className="stars">
                <span>Rating:</span>
                <div className="stars-display">
                  {[...Array(5)].map((_, index) => (
                    <span key={index}>
                      {index < re.star ? (
                        <FaStar color="#ffd700" size="18px" />
                      ) : (
                        <FaRegStar color="#ddd" size="18px" />
                      )}
                    </span>
                  ))}
                </div>
                <span>({re.star}/5)</span>
              </div>
              <span>Review : {re.review}</span><br />
            </div>
          )
        })
      }
    </>
  )
}

export default App
