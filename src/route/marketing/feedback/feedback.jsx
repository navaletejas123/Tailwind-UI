import React from 'react'

import { Route, Routes, Link } from "react-router-dom";
import Feedback from '../../../subContainer/marketingUI/feedback/feedback';

const FeedbackRoute = () => {
  return (
    <Routes>
    <Route path="/404-pages" element={<Feedback />} />
  
  
  </Routes>
  )
}

export default FeedbackRoute