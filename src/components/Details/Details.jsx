import { useDescription} from '../../hooks/useProjects.mjs'
import { useLocation } from 'react-router'
import { Link } from 'react-router';
import Loader from '../../assets/loader.jsx'
import './Details.css'

function Details() {
  let { state: { id} } = useLocation()

  const {data, isLoading} = useDescription(id);

  console.log('data', data);

  return (
    <>
        <div className='breadCrumbs'>
            <div aria-label="Click to go to Home page"><Link to="/"> Main page </Link></div>
            <div> {'>'} </div>
            <div> {data?.name} </div>
        </div>
        {
            isLoading ? (
                <><Loader /></>
            ) : (
                <div className='descriptionPage'>
                    <div className='title'>
                        {data.name}
                    </div>
                    <div className='description'>
                        {data.description}
                    </div>
                </div>
            )
        }
    </>
  )
}

export default Details