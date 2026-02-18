import React, { useState } from 'react'
import './CategoryList.css';
import { useContext } from 'react'
import { AppContext } from '../../Context/AppContext.jsx';
import { deleteCategory } from '../../service/CategoryService.js';
import toast from 'react-hot-toast';

const CategoryList = () => {

  const { categories, setCategories } = useContext(AppContext)
  const [searchItem, setSearchItem] = useState('')

  const filterCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchItem.toLowerCase())
  );

  const deleteCategoryById = async(categoryId) => {
    try {
      const response = await deleteCategory(categoryId)
      if(response.status === 204){
        const updatedCategories =categories.filter(category => category.categoryId !== categoryId)
        setCategories(updatedCategories);
        toast.success('Category deleted successfully');
      }else{
        toast.error('Failed to delete category');
      }
    } catch (error) {
      toast.error('Failed to delete category');
    }
  }


  return (
    <div className='category-list-container' style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
      <div className="row pe-2">
        <div className="input-group mb-2">
          <input type="text" name="keyword" id="keyword"
            placeholder='search by keyword'
            className='form-control'
            onChange={(e) => setSearchItem(e.target.value)}
            value={searchItem}
          />
          <span className="input-group-text">
            <i className="bi bi-search"></i>
          </span>
        </div>
      </div>
      <div className="row g-3 pe-2">
        {filterCategories.map((category, index) => (
          <div key={index} className="col-12">
            <div className="card p-3" style={{ backgroundColor: category.bgColor }}>
              <div className="d-flex align-items-center">
                <div style={{ marginRight: '15px' }}>
                  <img className="category-image" src={category.imgUrl} alt={category.name} />
                </div>
                <div className="flex-grow-1">
                  <h6 className="mb-1 text-white">{category.name}</h6>
                  <p className="mb-0 text-white">{category.items} Items</p>
                </div>
                <div>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteCategoryById(category.categoryId)}>
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CategoryList