import React from "react";

function ProfileCard({ name, role, learning, followers, following }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p className="role">{role}</p>

      <div className="btn-group">
        <button className="follow">Follow</button>
        <button className="message">Message</button>
      </div>

      <div className="stats">
        <div>
          <strong>{learning}</strong>
          <p>Learning</p>
        </div>
        <div>
          <strong>{followers}</strong>
          <p>Followers</p>
        </div>
        <div>
          <strong>{following}</strong>
          <p>Following</p>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
