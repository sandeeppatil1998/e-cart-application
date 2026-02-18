import React from 'react'
import'./ManageItems.css'
import ItemForm from '../../components/ItemForm/ItemForm'
import ItemList from '../../components/ItemList/ItemList'
import { useState } from 'react'

const ManageItems = () => {

  const[editingItem, setEditingItem] = useState(null);

  return (
    <div className='items-container text-light'>
      <div className="left-column">
        <ItemForm editingItem={editingItem} setEditingItem={setEditingItem}/>
      </div>
      <div className="right-column">
        <ItemList editingItem={editingItem} setEditingItem={setEditingItem}/>
      </div>
    </div>
  )
}

export default ManageItems