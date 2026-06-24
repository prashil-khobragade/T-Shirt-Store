
import './Offers.css'
import Exclusive_image from '../Assets/exclusive_image.jpg'


const Offers = () => {
  return (
    <div className='offers'>
    <div className='offers-left'>
        <h1>Exclusive <br/>Offers for you</h1>
        {/* <h1>Offers for you</h1> */}
        <p>ONLY ON BEST SELLER PRODUCTS</p>
        <button>Check Now</button>
    </div>
    <div className='offers-right'>
        <img src={Exclusive_image}/>
    </div>
      
    </div>
  )
}

export default Offers
