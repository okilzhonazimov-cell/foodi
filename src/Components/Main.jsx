import React from 'react'
import './main.css'
function Main() {
  return (
    <div>
      <main className='container'>
        <section className='hero'>
          <div className="text">
            <h1>Dive into Delights <br /> Of Delectable <span>Food</span></h1>
            <p>Where Each Plate Weaves a Story of Culinary <br /> Mastery and Passionate Craftsmanship</p>
            <div className="btn_div">
              <button className='btn1'>Explore Menu</button>
              <button className='btn2'>Book a Table</button>
              <button className='btn3'>💿</button>
            </div>
          </div>
          <img src="1.png" alt="daw" />
        </section>
        <section className='hero1'>
               <h2>Customer Favorites</h2>
               <h1>Popular Categories</h1>
               <div className="ota">
                <div className="card">
                  <div className="v">
                    <img src="4.png" alt="saf" />
                  </div>
                  <h2>Main Dish</h2>
                  <p>(86 dishes)</p>
                </div>
               </div>
        </section>
      </main>
    </div>
  )
}

export default Main

