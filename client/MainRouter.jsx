import React from 'react'
// A4 Performance: lazy and Suspense let pages load only when they are opened
import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import About from './src/about'
import Contact from './src/contact'
import Services from './src/services'

import Layout from './components/Layout'
import PrivateRoute from './lib/PrivateRoute.jsx'

// A4 Performance: these pages use Material UI (a big library), so they are lazy loaded.
// Their code is only downloaded when someone visits the page, which makes the first page load faster.
const Education = lazy(function () { return import('./src/education') })
const Project = lazy(function () { return import('./src/project') })
const Signup = lazy(function () { return import('./user/Signup.jsx') })
const Signin = lazy(function () { return import('./lib/Signin.jsx') })
const NewProject = lazy(function () { return import('./project/NewProject.jsx') })
const EditProject = lazy(function () { return import('./project/EditProject.jsx') })
const NewQualification = lazy(function () { return import('./qualification/NewQualification.jsx') })
const EditQualification = lazy(function () { return import('./qualification/EditQualification.jsx') })
const Messages = lazy(function () { return import('./contact/Messages.jsx') })
const EditContact = lazy(function () { return import('./contact/EditContact.jsx') })

const MainRouter = () => {
return (<div>
<Layout/>
    {/* A4 Performance: shows "Loading..." for a moment while a lazy page downloads */}
    <Suspense fallback={<p>Loading...</p>}>
    <Routes>
    <Route exact path="/" element={<Home />} />
    <Route exact path="/about" element={<About />} />
    <Route exact path="/education" element={<Education />} />
    <Route exact path="/project" element={<Project />} />
    <Route exact path="/services" element={<Services />} />
    <Route exact path="/contact" element={<Contact />} />

    {/* NEW: sign up and sign in pages */}
    <Route path="/signup" element={<Signup />} />
    <Route path="/signin" element={<Signin />} />

    {/* NEW: Admin pages - PrivateRoute means you must be signed in to open them */}
    <Route path="/project/new" element={<PrivateRoute><NewProject /></PrivateRoute>} />
    <Route path="/project/edit/:projectId" element={<PrivateRoute><EditProject /></PrivateRoute>} />
    <Route path="/education/new" element={<PrivateRoute><NewQualification /></PrivateRoute>} />
    <Route path="/education/edit/:qualificationId" element={<PrivateRoute><EditQualification /></PrivateRoute>} />
    <Route path="/messages" element={<PrivateRoute><Messages /></PrivateRoute>} />
    <Route path="/contact/edit/:contactId" element={<PrivateRoute><EditContact /></PrivateRoute>} />
</Routes>
    </Suspense>
</div>
)
}
export default MainRouter