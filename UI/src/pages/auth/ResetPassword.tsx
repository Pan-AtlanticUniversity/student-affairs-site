import { ChangeEvent, FormEvent, useState } from 'react';
import { Box, Button, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import Image from 'mui-image';
import axios from 'axios';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthNavBar, Footer, Message } from '../../components';
import resetSVG from '../../assets/svgs/reset-password.svg';

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token') || '';
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: '',
    });
    const [message, setMessage] = useState<string | null>(null);
    const [openState, setOpenState] = useState(false);
    const [mode, setMode] = useState<'success' | 'error' | 'warning' | 'info'>('success');

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage(null);

        if (!token) {
            setMessage('Missing password reset token. Please request a new reset link.');
            setMode('error');
            setOpenState(true);
            return;
        }

        if (formData.password.length < 8) {
            setMessage('Password must be at least 8 characters long.');
            setMode('error');
            setOpenState(true);
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setMessage('Passwords do not match.');
            setMode('error');
            setOpenState(true);
            return;
        }

        try {
            const response = await axios.post(
                '/api/v1/auth/reset_password',
                { token, password: formData.password },
                { withCredentials: true }
            );
            setMessage(response.data.message || 'Password reset successful.');
            setMode('success');
            setOpenState(true);
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setMessage(error.response?.data?.message || 'Password reset failed.');
            } else {
                setMessage('Password reset failed.');
            }
            setMode('error');
            setOpenState(true);
        }
    };

    return (
        <Stack
            alignItems="center"
            gap={3}
            sx={{
                overflowY: 'scroll',
                overflowX: 'hidden',
                position: 'relative',
                zIndex: 0,
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: '0',
                    left: '100%',
                    transform: 'translate(-75%, -25%)',
                    zIndex: -1,
                    backgroundColor: 'secondary.main',
                    width: 'clamp(200px, 50vw, 400px)',
                    aspectRatio: 1,
                    borderRadius: '50%',
                },
            }}
        >
            <AuthNavBar />
            <Message message={message} openState={openState} setOpenState={setOpenState} mode={mode} />
            <Stack
                sx={{
                    flexDirection: { xs: 'column-reverse', md: 'row' },
                    justifyContent: 'space-evenly',
                    alignItems: 'center',
                }}
                width="100%"
            >
                <Stack
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{ width: { xs: '95%', sm: '400px' }, marginBottom: { xs: '75px' } }}
                    gap={4}
                    pl={1}
                    pr={1}
                >
                    <Typography variant="h5" color="primary" fontFamily="leckerli-one" sx={{ textAlign: 'center' }}>
                        Reset Password
                    </Typography>

                    <TextField
                        id="password"
                        name="password"
                        type="password"
                        variant="outlined"
                        label="New password"
                        value={formData.password}
                        onChange={handleChange}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LockIcon />
                                </InputAdornment>
                            ),
                        }}
                        required
                    />
                    <TextField
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        variant="outlined"
                        label="Confirm new password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LockIcon />
                                </InputAdornment>
                            ),
                        }}
                        required
                    />
                    <Stack alignItems="center" width="100%" gap={1}>
                        <Button variant="contained" sx={{ textTransform: 'none', padding: '15px 0', width: '100%' }} type="submit">
                            Reset password
                        </Button>
                    </Stack>
                </Stack>
                <Box sx={{ flexGrow: 1, maxWidth: '500px' }} zIndex={1}>
                    <Image src={resetSVG} style={{ height: '100%' }} />
                </Box>
            </Stack>
            <Footer />
        </Stack>
    );
};

export default ResetPassword;
