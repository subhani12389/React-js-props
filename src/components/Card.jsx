import React from 'react'
import {Bookmark} from 'lucide-react'
const Card = (props) => {
  return (
    <div className='hello'>
      <div className='parent'>
      <div className="card">
        <div className="top">
          <img src={props.brand} alt='logo'/>
          <button>save <Bookmark  size={12} style={{marginLeft:"4px"}}/> </button>
        </div>
        <div className="center">
          <h3>{props.company} <span>{props.datePosted}</span></h3>
          <h2>{props.posts}</h2>
          <div>
            <button><h4>{props.tag1}</h4></button>

            <button><h4>{props.tag2}</h4></button>
          </div>
        </div>

        <div className="bottom">
          <div>
            <div>
              <h3>{props.pay}</h3>
              <p>Mumbai,India</p>
              <button>Apply Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Card
