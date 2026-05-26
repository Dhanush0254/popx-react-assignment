import { IoCamera } from 'react-icons/io5'
import avatarImg from '../../assets/avatar.png'
import './ProfileCard.css'

function ProfileCard({ name, email, avatarUrl }) {
  return (
    <div className="profile-card">
      <div className="profile-avatar">
        <img src={avatarUrl || avatarImg} alt={name} />
        <div className="camera-badge">
          <IoCamera />
        </div>
      </div>
      <div className="profile-info">
        <h3>{name}</h3>
        <p>{email}</p>
      </div>
    </div>
  )
}

export default ProfileCard
