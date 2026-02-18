import { assets } from '../../assets/assets.js'
import { AppContext } from '../../Context/AppContext.jsx'
import { useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { addCategory } from '../../service/CategoryService.js';

const CategoryForm = () => {

    const { categories, setCategories } = useContext(AppContext);
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
        name: '',
        description: '',
        bgColor: 'EA7773'
    });

    useEffect(() => {
        // console.log(data);
    }, [data])

    const onChangeHandler = (e) => {
        const value = e.target.value;
        const name = e.target.name;
        setData((data) => ({ ...data, [name]: value }))
    }

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        if(!image){
            toast.error('Please select an image');
            return;
        }

        const formData = new FormData();
        formData.append('category', JSON.stringify(data));
        formData.append('file', image);
        try {
            const response = await addCategory(formData);
            if (response.status === 201) {
                setCategories([...categories, response.data]);
                toast.success('Category added successfully');
                setData({ name: '', description: '', bgColor: '#EA7773' });
                setImage(false);
            }
        } catch (error) {
            console.log(error);
            toast.error('Failed to add category');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='mx-2 mt-2'>
            <div className="row">
                <div className="card col-md-12 form-container">
                    <div className="card-body">
                        <form onSubmit={onSubmitHandler}>
                            <div className="mb-3">
                                <label htmlFor="image" className="form-label">
                                    <img src={image ? URL.createObjectURL(image) : assets.upload} alt="" width={48} />
                                </label>
                                <input type="file" name='image' id='image' className='form-control' hidden onChange={(e) => setImage(e.target.files[0])}/>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input type="text" name='name'
                                    id='name'
                                    className='form-control'
                                    placeholder='Category Name'
                                    onChange={onChangeHandler}
                                    value={data.name}
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="description" className="form-label">Description</label>
                                <textarea name='description'
                                    id='description'
                                    rows="5"
                                    className='form-control'
                                    placeholder='Category Description'
                                    onChange={onChangeHandler}
                                    value={data.description}
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="bgcolor" className="form-label">Background Color</label>
                                <br />
                                <input type="color"
                                    name='bgColor'
                                    id='bgcolor'
                                    placeholder='#ffffff'
                                    onChange={onChangeHandler}
                                    value={data.bgColor}
                                />
                            </div>
                            <button type="submit" className='btn btn-outline-primary' disabled={loading}>{loading ? 'Adding...' : 'Add Category'}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CategoryForm