import React, { useState } from 'react';
import { AppBar, Toolbar, Drawer, List, ListItem, ListItemText, ListItemIcon, Button, Grid } from '@mui/material';
import logo from '../assets/header/logo.svg'
import Image from 'next/image';
import Sidebar from './Sidebar';
import { UserAuth } from '@/contexts/AuthContext';

const Header: React.FC = () => {

  const [open, setOpen] = useState(false);

  const handleDrawerOpen = () => {
    const isMobile = window.innerWidth <= 550;
    if (isMobile) {
    setOpen(true);
    }
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };
  const { logout, user, setUser } = UserAuth();

  return (
		<div>
			<AppBar position="static" color="info" className="header">
				<Toolbar sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
					<Image src={logo} alt="logo" width={46} height={46} className="logoImage" onClick={handleDrawerOpen} />
					{user && (
						<Grid item>
							<Button variant="outlined" color="secondary" onClick={() => logout()}>
								Logout
							</Button>
						</Grid>
					)}
				</Toolbar>
			</AppBar>

			<Drawer anchor="left" open={open} onClose={handleDrawerClose}>
				<Sidebar />
			</Drawer>
		</div>
	);
};

export default Header;
