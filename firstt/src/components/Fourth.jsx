import React from 'react'

const Fourth = () => {
    return (
        <div className='cards'>
            <div className='card'>
                <img src='./card-logo.png'></img>
                <p>Professional hard courts<span> with tournament-grade lighting & climate control-play in</span> perfect conditions in any season.</p>
                <div className='btnn'>
                    <div className='btn'>
                        <div className='lbtn'>

                        </div>
                    </div>
                    <p>Game Mode</p>

                </div>

            </div>
            <div className='card'>
                <button>Private & Group Lessons</button>
            </div>
            <div className='card'>
                <div className='txt'>
                    <h1>100+</h1>
                    <h3>Pro Coaches</h3>
                    <p>Certified professionals ready to boost your game from first serve to tournament level.</p>
                </div>
                <div className="dots">
                    <div className='stats'>
                        <h3>Beginner</h3>
                        <div className="circles1">
                     <div className="circle"></div>
                     <div className="circle"></div>
                     <div className="circle"></div>
                     <div className="circle"></div>
                     <div className="circle"></div>
                     <div className="circle"></div>
                     <div className="circle"></div>
                     <div className="circle"></div>
                     <div className="circle"></div>
                     <div className="circle"></div>
                        </div>
                        <h3 className='h3 '>55</h3>
                    </div>
                    <div className='stats'>
                        <h3>Intermediate</h3>
                        <div className="circles2">
                          <div className="circle"></div>
                          <div className="circle"></div>
                          <div className="circle"></div>
                          <div className="circle"></div>
                          <div className="circle"></div>
                          <div className="circle"></div>
                          <div className="circle"></div>
                          <div className="circle"></div>
                        </div>
                        <h3>40</h3>
                    </div>
                    <div className='stats'>
                        <h3>Advanced</h3>
                        <div className="circles3">
                            <div className="circle"></div>
                            <div className="circle"></div>
                            <div className="circle"></div>
                            <div className="circle"></div>
                            <div className="circle"></div>
                            <div className="circle"></div>
                            <div className="circle"></div>
                        </div>
                        <h3 >35</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Fourth
