import '../../css/Header/Header.css'
import footLink from '../../assets/FootLink.png'
import menu from '../../assets/Menu.png'
import search from '../../assets/search.png'
import calendar from '../../assets/Calendar.png'
import shield from '../../assets/Shield.png'
import user from '../../assets/user.png'

export default function Header () {
    return(
        <header>
            <div className="header_div">
                <img src={menu} />
                <div className="title_div">
                    <a href='/'>
                        <img src={footLink} />
                    </a>
                </div>
                <div className="search_div">
                    <div className="search_box">
                        <img src={search} />
                        <input className='w-100' id="header_search" name="header_search" type="text" placeholder="지역, 구장, 팀이름으로 찾기" />
                    </div>
                </div>
                <img src={calendar} />
                <a href='/teamList'>
                    <img src={shield} />
                </a>
                <img src={user} />
            </div>
        </header>
    );
}