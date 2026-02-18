import React, { useContext, useState } from 'react'
import './DisplayItems.css'
import { AppContext } from '../../Context/AppContext'
import Item from '../Item/Item'
import SearchBox from '../SearchBox/SearchBox'

const DisplayItems = ({selectedCategory}) => {

  const{ itemsData } = useContext(AppContext)
  const[searchText, setSearchText] = useState('');

  const filteredItems = itemsData.filter((item) => {
    if(!selectedCategory) return true;
    return item.categoryId === selectedCategory
  }).filter((item) => {
    return item.name.toLowerCase().includes(searchText.toLowerCase());
  })

  return (
    <div className='p-3'>
      <div className="d-flex justify-content-between align-items-canter mb-2">
        <div></div>
        <div>
          <SearchBox onSearch={setSearchText}/>
        </div>
      </div>
      <div className="row g-3">
        {filteredItems.map((item, index) =>(
          <div key={index} className='col-md-4 col-sm-6'>
            <Item 
              itemName={item.name}
              itemImage={item.imgUrl}
              itemPrice={item.price}
              itemId={item.itemId}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default DisplayItems