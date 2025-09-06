import goal1 from "../assets/images/goal-1.png";
import goal2 from "../assets/images/goal-2.png";
import goal3 from "../assets/images/goal-3.png";
import onboarding1 from "../assets/images/onboarding1.png";
import onboarding2 from "../assets/images/onboarding2.png";
import onboarding3 from "../assets/images/onboarding3.png";
import onboarding4 from "../assets/images/onboarding4.png";

import AbWorkout from "../assets/icons/AbWorkout";
import Achievement from "../assets/icons/Achievement";
import Activitty from "../assets/icons/Activitty";
import Activity from "../assets/icons/Activity";
import ActivityActive from "../assets/icons/Activity-Active";
import BackIcon from "../assets/icons/BackIcon";
import Boots from "../assets/icons/Boots";
import CalendarTwo from "../assets/icons/CalenderTwo";
import Cam from "../assets/icons/Camera";
import CamActive from "../assets/icons/Camera-Active";
import Chervon from "../assets/icons/Chervon";
import Close from "../assets/icons/Close";
import CloseII from "../assets/icons/CloseII";
import DateTime from "../assets/icons/DateTime";
import DotsIcon from "../assets/icons/DotIcon";
import food1 from "../assets/icons/Food1";
import food2 from "../assets/icons/Food2";
import FullBodyWorkout from "../assets/icons/FullBodyWorkout";
import Glass from "../assets/icons/Glass";
import Home from "../assets/icons/Home";
import HomeActive from "../assets/icons/Home-Active";
import Love from "../assets/icons/Love";
import LowerBodyWorkout from "../assets/icons/LowerBodyWorkout";
import Message from "../assets/icons/Message";
import NotificationIcon from "../assets/icons/Notification";
import NotificationS from "../assets/icons/NotificationS";
import Privacy from "../assets/icons/Privacy";
import Profile from "../assets/icons/Profile";
import ProfileActive from "../assets/icons/Profile-Active";
import ProfileS from "../assets/icons/ProfileS";
import SearchIcon from "../assets/icons/Search";
import Setting from "../assets/icons/Setting";
import SettingsIcon from "../assets/icons/SettingsIcon";
import ShareIcon from "../assets/icons/ShareIcon";
import Workout from "../assets/icons/Workout";
import BannerBackground from "../assets/images/BannerBackground";
import VideoSection from "../assets/images/videosection.png";

import BedTime from "../assets/icons/BedTime";
import Calendar from "../assets/icons/Calendar";
import Difficulty from "../assets/icons/Difficulty";
import Fullbody from "../assets/icons/FullBod";
import Lowerbody from "../assets/icons/LowerBody";
import Repeat from "../assets/icons/Repeat";
import SleepClock from "../assets/icons/SleepClock";
import Vibrate from "../assets/icons/Vibrate";
import exercise1 from "../assets/images/exercise1.png";
import exercise2 from "../assets/images/exercise2.png";
import exercise3 from "../assets/images/exercise3.png";
import exercise4 from "../assets/images/exercise4.png";
import exercise5 from "../assets/images/exercise5.png";
import exercise6 from "../assets/images/exercise6.png";
import exercise7 from "../assets/images/exercise7.png";
import exercise8 from "../assets/images/exercise8.png";
import LinearGradientBG from "../assets/images/LinearGradientBG";
import WorkoutDetailsImg from "../assets/images/WorkoutDetailsImg";

import Bottle from "../assets/icons/Bottle";
import Dumble from "../assets/icons/Dumble";
import FireIcon from "../assets/icons/FireIcon";
import Rope from "../assets/icons/Rope";

import Corvet from "../assets/icons/Corvet";
import Set1 from "../assets/images/Set1.png";
import Set2 from "../assets/images/Set2.png";
import Set3 from "../assets/images/Set3.png";
import Set4 from "../assets/images/Set4.png";
import Set5 from "../assets/images/Set5.png";
import Set6 from "../assets/images/Set6.png";
import Set7 from "../assets/images/Set7.png";
import Set8 from "../assets/images/Set8.png";



const EyeClosedIcon = require('../assets/icons/Hide.png');
const PasswordIcon = require('../assets/icons/Lock.png');
const EmailIcon = require('../assets/icons/Message.png');
const UserIcon = require('../assets/icons/Profile');
const EyeOpenIcon = require('../assets/icons/Show.png');
const Facebook = require('../assets/icons/Facebook.png');
const Google = require('../assets/icons/Google.png');
const Login = require('../assets/icons/Login.png');



export const images = {
    onboarding1,
    onboarding2,
    onboarding3,
    onboarding4,
    goal1,
    goal2,
    goal3,
};

export const workout = {
    Fullbody: Fullbody,
    Lowerbody: Lowerbody,
}

export const icons = {
    EmailIcon,
    EyeClosedIcon,
    EyeOpenIcon,
    PasswordIcon,
    UserIcon,
    Facebook,
    Google,
    Login,
}

export const ecerciseImg = {
    exercise1,
    exercise2,
    exercise3,
    exercise4,
    exercise5,
    exercise6,
    exercise7,
    exercise8,
}

export const tabIcons = {
    home: {
        active: <HomeActive />,
        inactive: <Home />,
    },
    cam: {
        active: <CamActive />,
        inactive: <Cam />,
    },
    activity: {
        active: <ActivityActive />,
        inactive: <Activity />,
    },
    profile: {
        active: <ProfileActive />,
        inactive: <Profile />,
    },
}

export {
    BackIcon,
    BannerBackground,
    Boots, CalendarTwo, Close, CloseII, DateTime, DotsIcon, FireIcon, Glass, LinearGradientBG, Love, NotificationIcon,
    SearchIcon,
    SettingsIcon,
    ShareIcon, VideoSection, WorkoutDetailsImg
};


export const onboarding = [
    {
        id: 1,
        title: "Track Your Goal",
        description:
            "Don't worry if you have trouble determining your goals, We can help you determine your goals and track your goals",
        image: images.onboarding1,
    },
    {
        id: 2,
        title: "Get Burn",
        description:
            "Let’s keep burning, to achive yours goals, it hurts only temporarily, if you give up now you will be in pain forever",
        image: images.onboarding2,
    },
    {
        id: 3,
        title: "Eat Well",
        description:
            "Let's start a healthy lifestyle with us, we can determine your diet every day. healthy eating is fun",
        image: images.onboarding3,
    },
    {
        id: 4,
        title: "Improve Sleep Quality",
        description:
            "Improve the quality of your sleep with us, good quality sleep can bring a good mood in the morning",
        image: images.onboarding4,
    },
];

export const goalSlides = [
    {
        id: 1,
        title: "Improve Shape",
        description:
            "I have a low amount of body fat and need / want to build more muscle",
        image: images.goal1,
    },
    {
        id: 2,
        title: "Lean & Tone",
        description:
            "I’m “skinny fat”. look thin but have no shape. I want to add learn muscle in the right way",
        image: images.goal2,
    },
    {
        id: 3,
        title: "Lose a Fat",
        description:
            "I have over 20 lbs to lose. I want to drop all this fat and gain muscle mass",
        image: images.goal3,
    },
];

export const workoutIcons = {
    fullBody: FullBodyWorkout,
    lowerBody: LowerBodyWorkout,
    abs: AbWorkout,
};

export const foodIcons = {
    Food1: food1,
    Food2: food2
}

export const settingsIcons = {
    ProfileS: ProfileS,
    Achievement: Achievement,
    Activitty: Activitty,
    Workout: Workout,
    Message: Message,
    Privacy: Privacy,
    NotificationS: NotificationS,
    Setting: Setting,
    Chervon: Chervon,
    
}

export const comparisonIcons = {
    BedTime: BedTime,
    SleepClock: SleepClock,
    Repeat: Repeat,
    Vibrate: Vibrate,
    Calendar: Calendar,
    Difficulty: Difficulty,
}

export const itemsIcons = {
    Rope: Rope,
    Dumble: Dumble,
    Bottle: Bottle,
}

export const setIcons = {
    Set1,
    Set2,
    Set3,
    Set4,
    Set5,
    Set6,
    Set7,
    Set8,
    Corvet: Corvet,
}

export { default as WorkoutButton } from "../assets/icons/WorkoutButton";

