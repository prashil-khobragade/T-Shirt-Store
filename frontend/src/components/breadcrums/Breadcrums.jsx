

import './Breadcrums.css'
import arrow_icon from '../Assets/breadcrump-arrow.png'

const Breadcrums = (props) => {
    const {product} = props
  return (
    <div className='Breadcrums'>
      HOME <img src={arrow_icon}/>SHOP <img src={arrow_icon}/>{product.category} <img src={arrow_icon}/> {product.name}
    </div>
  )
}

export default Breadcrums
