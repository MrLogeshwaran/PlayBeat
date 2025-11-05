import React from 'react'

const AlbumItem = ({image,name,desc,id}) => {
  return (
    <div className='min-img'>
      <img className='image-items' src={image} alt="" />
      <p className='image-pera-1'>{name}</p>
      <p className='image-pera-2'>{desc}</p>
    </div>
  )
}

export default AlbumItem
