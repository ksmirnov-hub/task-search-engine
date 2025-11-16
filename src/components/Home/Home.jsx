import { useState } from 'react';
import { Link } from 'react-router';
import useDebounce from '../../hooks/useDebounce.mjs';
import Loader from '../../assets/loader.jsx'
import { useProjects } from '../../hooks/useProjects.mjs';
import './Home.css'

function Home() {
  const [search, setSearch] = useState('');
  const debouncedInput = useDebounce(search, 500);
  const {data, isLoading} = useProjects(debouncedInput);

  return (
    <>
      <div className='searchBlock'>
        <input
          name='search'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Type here"
          aria-placeholder="Type here"
          aria-describedby="hint"
        />
        <div id="hint">Find a task</div>
      </div>
        {
            isLoading ? (
                <div className="homePage"><Loader /></div>
            ) : (
              <div className="homePage">

                <div className='list'>
                  <ul>
                    {
                      data.map((item) => 
                        (<li key={item.id}>
                          <div>
                            <div className='taskName'>
                              {item.name}
                            </div>
                            <div className='readMore' aria-label="Click to read more">
                              <Link to="/details" state={{ id: item.id }}> read more </Link>
                            </div>
                          </div>
                        </li>))
                      }
                  </ul>
                </div>
              </div>
            )
        }
    </>
  )
}

export default Home