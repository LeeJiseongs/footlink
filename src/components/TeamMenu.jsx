import '../css/TeamMenu.css'
import search from '../assets/search.png'

export default function TeamMenu() {
    return (
      <div className="team_menu">
        <ul>
            <li className='active'>팀 목록</li>
            <li>팀원 모집</li>
        </ul>
        <div className='team_search'>
            <img src={search} alt="" />
            <input id="team_search" name="team_search" type="text" placeholder="팀 이름을 입력해주세요" />
        </div>
      </div> 
    );
}