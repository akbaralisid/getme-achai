import React from 'react'

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div>
        <footer  className='bg-gray-900 text-white p-4 flex justify-center items-center'>
            <div> Copyright &copy; {year} get me a chai -Fund your project with chai created for chai lover - All rights reserved </div>
        </footer>
        

      
    </div>
  )
}

export default Footer
