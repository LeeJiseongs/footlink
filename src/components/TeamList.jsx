import { useState } from 'react'
import '../css/TeamList.css'
import TeamMenu from './TeamMenu'
import TeamSubMenu from './TeamSubMenu';
import teamImg from '../assets/team_logo.png'
import userIcon from '../assets/user_white.png'
import viewIcon from '../assets/view.png'
import favoriteIcon from '../assets/favorite.png'

export default function TeamList() {
    const [selectButton, setSelectButton] = useState();

    const selectHandeler = (selectButton) => {
        setSelectButton(selectButton);
    }

    return(
        <main>
            <TeamMenu />
            <TeamSubMenu />
            <div className='team_div'>
                <div className='team_img'>
                    <img src={teamImg} />
                </div>
                <div className='team_info'>
                    <div className='team_name'>
                        <p>스마트풋살</p>
                        <div className='user_count'>
                            <img src={userIcon} />
                            <span>15</span>
                        </div>
                    </div>
                    <div className='team_area'>
                        <span>전북 전주시</span>
                        <span>전주 두잇 풋살장</span>
                    </div>
                    <div className='team_details'>
                        <span>남녀모두</span>
                        <span>20대</span>
                        <span>매일 점심</span>
                        <span>비기너 1</span>
                    </div>
                </div>
                <div className='team_view_favorite'>
                    <div className='team_view'>
                        <img src={viewIcon} />
                        <span>35</span>
                    </div>
                    <div className='team_favorite'>
                        <img src={favoriteIcon}></img>
                        <span>50</span>
                    </div>
                </div>
            </div>
        </main>
    )
}