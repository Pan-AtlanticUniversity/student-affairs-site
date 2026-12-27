import { Box, createSvgIcon, Grid, IconButton, Paper, Stack, Typography } from '@mui/material';
import { Banner, Footer, NavBar, ProfileCard, TextBox } from '../../components';
import { accent, dark, disabled, grey } from '../../context/theme';
import dayjs from 'dayjs';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useLocation, useParams } from "react-router-dom";
import PersonIcon from '@mui/icons-material/Person';
import XIcon from '@mui/icons-material/X';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import LanguageIcon from '@mui/icons-material/Language';
import { ClubItem, ClubLogo } from '../../components/club';
import { clubCover } from '../../components/club/cover';
import CustomLoader from '../../components/CustomLoader';

const useClub = (id?: string): ClubItem | null | undefined => {
    const location = useLocation();
    const passedClub: ClubItem | undefined = location.state?.club;
    const fromState = passedClub?._id === id ? passedClub : undefined;
    const [fetched, setFetched] = useState<{ id: string; club: ClubItem | null }>();

    useEffect(() => {
        if (fromState || !id) return;
        let active = true;
        axios.get<ClubItem>(`/api/v1/club/${id}`)
            .then((res) => active && setFetched({ id, club: res.data?._id ? res.data : null }))
            .catch(() => active && setFetched({ id, club: null }));
        return () => { active = false; };
    }, [id, fromState]);

    return fromState ?? (fetched && fetched.id === id ? fetched.club : undefined);
};

const formatMeetingTime = (meetingTime?: string) => {
    if (!meetingTime) return "nil";
    if (meetingTime.startsWith('custom')) return meetingTime.split(':').slice(1).join(':');
    const time = dayjs(meetingTime);
    return time.isValid() ? `${time.format("hA dddd")}s` : meetingTime;
};

const ClubDetail = () => {
    const TikTokIcon = createSvgIcon(
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
        >
            <path d="M22.465,9.866c-2.139,0-4.122-0.684-5.74-1.846v8.385c0,4.188-3.407,7.594-7.594,7.594
            c-1.618,0-3.119-0.51-4.352-1.376c-1.958-1.375-3.242-3.649-3.242-6.218c0-4.188,3.407-7.595,7.595-7.595
            c0.348,0,0.688,0.029,1.023,0.074v0.977v3.235c-0.324-0.101-0.666-0.16-1.023-0.16c-1.912,0-3.468,1.556-3.468,3.469
            c0,1.332,0.756,2.489,1.86,3.07c0.481,0.253,1.028,0.398,1.609,0.398c1.868,0,3.392-1.486,3.462-3.338L12.598,0h4.126
            c0,0.358,0.035,0.707,0.097,1.047c0.291,1.572,1.224,2.921,2.517,3.764c0.9,0.587,1.974,0.93,3.126,0.93V9.866z" />
        </svg>,
        'TikTok',
    );

    const CLUB_MAPPING: { [key: string]: JSX.Element } = {
        instagram: <InstagramIcon sx={{ fontSize: { xs: "20px", sm: "24px", md: "28px" } }} />,
        twitter: <XIcon sx={{ fontSize: { xs: "20px", sm: "24px", md: "28px" } }} />,
        youtube: <YouTubeIcon sx={{ fontSize: { xs: "20px", sm: "24px", md: "28px" } }} />,
        facebook: <FacebookIcon sx={{ fontSize: { xs: "20px", sm: "24px", md: "28px" } }} />,
        linkedin: <LinkedInIcon sx={{ fontSize: { xs: "20px", sm: "24px", md: "28px" } }} />,
        tiktok: <TikTokIcon sx={{ fontSize: { xs: "20px", sm: "24px", md: "28px" } }} />,
        github: <GitHubIcon sx={{ fontSize: { xs: "20px", sm: "24px", md: "28px" } }} />,
        website: <LanguageIcon sx={{ fontSize: { xs: "20px", sm: "24px", md: "28px" } }} />,
        mail: <EmailIcon sx={{ fontSize: { xs: "20px", sm: "24px", md: "28px" } }} />
    };
    

    const { _id } = useParams();
    const club = useClub(_id);

    if (club === undefined) {
        return <CustomLoader />;
    }

    if (club === null) {
        return <Typography variant="h6">No club details available.</Typography>;
    }

    const cover = clubCover(club);
    const paragraphs = (club.about ?? '').split('\n').filter((paragraph) => paragraph.trim());

    return (
        <Stack minHeight={"100vh"} sx={{
            gap: { xs: 6, md: 10, lg: 14 },
            overflowY: "scroll", overflowX: "hidden",
            backgroundColor: grey,
            backgroundSize: "cover",
        }}>
            <NavBar route="Clubs" />

            <Box sx={{
                position: "relative",
                width: '100%',
                zIndex: 0,
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    transform: 'translate(-50%, 50%)',
                    zIndex: -1,
                    backgroundColor: accent,
                    width: "clamp(150px, 50vw, 300px)",
                    aspectRatio: 1,
                    maxWidth: "350px",
                    borderRadius: '50%'
                }
            }}>
                <Banner
                    bannerImage={cover.src}
                    contain={cover.fit === "contain"}
                    background={cover.background}
                />
                <TextBox
                    title={club.name}
                />
            </Box>

            <Stack position={'relative'}
                pl={3} pr={3}
                sx={{
                    flexDirection: "column",
                    overflowX: "visible",
                    overflowY: 'visible',
                    gap: { xs: 5, md: 7 },
                    alignItems: 'center',
                    zIndex: 1,
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: '100%',
                        left: '0',
                        transform: 'translate(-50%, -45%)  rotate(35deg)',
                        zIndex: -1,
                        border: '15px #18BC9C solid',
                        width: { xs: '65vw' },
                        aspectRatio: '1',
                        maxWidth: "300px",
                        borderRadius: 5,
                        display: "block"
                    }
                }}

            >
                {(club.logo || paragraphs.length > 0) &&
                    <Stack sx={{
                        padding: { xs: "10px", md: "30px" },
                        borderRadius: "10px",
                        width: "100%",
                        marginBottom: 2,
                        boxShadow: 1,
                        zIndex: 1,
                        gap: 2,
                        alignItems: { xs: 'center', md: 'flex-start' },
                        flexDirection: { xs: 'column', md: 'row' },
                    }}>
                        <ClubLogo club={club} size={120} />
                        <Stack gap={2}>
                            {paragraphs.map((paragraph, index) => (
                                <Typography
                                    variant="body1"
                                    color={dark}
                                    textAlign={'left'}
                                    key={index}
                                >{paragraph}</Typography>
                            ))}
                        </Stack>
                    </Stack>
                }

                {
                    club.executives?.length > 0 &&
                    <Stack gap={'inherit'} width={'100%'}
                        sx={{
                            position: "relative",
                            zIndex: 0,
                            overflowX: 'visible',
                            '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                right: 0,
                                transform: 'translate(50%, -50%)',
                                zIndex: -1,
                                backgroundColor: 'secondary.main',
                                width: "clamp(150px, 50vw, 300px)",
                                aspectRatio: 1,
                                maxWidth: "350px",
                                borderRadius: '50%'
                            }
                        }}
                    >

                        <Typography variant="h4" fontFamily={"Barlow"} color={dark} width={'100%'} textAlign='center'>
                            Executives
                        </Typography>
                        <Grid
                            container
                            spacing={4}
                            alignItems={'center'}
                            justifyContent="center"
                        >
                            {club.executives.map((exec, index: number) => (
                                <Grid item key={index} xs={12} sm={6} md={3}// Ensure the Grid item uses flexbox for centering
                                    justifyContent="center" // Centers horizontally
                                    alignItems={'center'}
                                    display={'flex'}
                                    flexDirection={'column'}
                                >
                                    <ProfileCard
                                        imageUrl={exec.image}
                                        name={exec.full_name}
                                        role={exec.post}
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    </Stack>
                }

                {/* More Information Section */}
                <Paper
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        padding: { xs: "20px 15px", md: "30px 25px" },  // Adjust padding based on screen size
                        borderRadius: "15px",
                        backgroundColor: "#FFFFFF",
                        width: { xs: '95%', sm: '85%', md: '80%', lg: '95%' }, // Responsively adjust width
                        gap: 2,
                    }}
                    elevation={3}
                >
                    <Stack direction="row" justifyContent="space-between" width="100%">
                        <Typography
                            variant="body1" // Increase text size for larger screens
                            color="text.secondary"
                            sx={{ fontSize: { xs: '12px', md: '14px', lg: '16px' } }}  // Adjust font size dynamically
                        >
                            More Information
                        </Typography>

                        <Stack direction="row" alignItems="center" gap={0.5}>
                            <PersonIcon sx={{ color: disabled, fontSize: { xs: '18px', md: '24px' } }} /> {/* Resize the icon */}
                            <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{ fontSize: { xs: '12px', md: '14px', lg: '16px' } }}
                            >
                                {club.member_count ?? "nil"}
                            </Typography>
                        </Stack>
                    </Stack>

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ width: '100%', textAlign: 'left', fontSize: { xs: '12px', md: '14px', lg: '16px' } }}
                    >
                        Meeting Time: {formatMeetingTime(club.meeting_time)}
                    </Typography>

                    <Stack direction={'row'} justifyContent={'center'} alignItems={'center'}>
                        {club.handles?.map(item => (
                            <IconButton
                                aria-label={item.handle}
                                color="primary"
                                href={item.handle === 'mail' ? `mailto:${item.url}` : item.url}
                                target={item.handle !== 'mail' ? "_blank" : undefined}
                                rel={item.handle !== 'mail' ? "noopener noreferrer" : undefined}
                                key={item.handle}
                                sx={{ fontSize: { xs: '20px', md: '24px', lg: '30px' } }}  // Increase icon button size
                            >
                                {CLUB_MAPPING[item.handle]}
                            </IconButton>
                        ))}
                    </Stack>
                </Paper>

            </Stack>

            <Footer />
        </Stack>
    );
};

export default ClubDetail;
