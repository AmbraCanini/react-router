import { useState } from 'react'

function About() {
  return (
    <div>
      <header>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/products">Products</a>
      </header>
    <div className="content">
      <h1>About Us</h1>
      <p>This page provides information about our company and team.</p>
    </div>
    </div>
  )
}

export default About

