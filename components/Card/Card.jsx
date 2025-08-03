import React from 'react'
import Employee from '../Employee/Employee'
const Card = () => {
  return (
    <>
    <Card dense raised>
  <CardBody>
    <small>NAME :{Employee.form.Name}</small>
  </CardBody>
</Card>
    </>
  )
}

export default Card