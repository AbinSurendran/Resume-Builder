import React from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { FaHome } from "react-icons/fa";

function LandingPage() {
  return (
    <>
    LandingPage
        <Stack spacing={2} direction="row">
      <Button variant="text">Text</Button>
      <Button variant="contained">Contained</Button>
      <Button variant="outlined">Outlined</Button>
    </Stack>
    <FaHome />
    </>
  )
}

export default LandingPage