import styles from './TeamCard.module.css'

export default function TeamCard({ member }) {
  return (
    <article className={styles.teamCard}>
      <div className={styles.imageContainer}>
        {member.image ? (
          <img src={member.image} alt={member.name} className={styles.avatar} />
        ) : (
          <div className={styles.avatarPlaceholder}>
            <span>{member.name.split(' ').map(n => n[0]).join('')}</span>
          </div>
        )}

        <div className={styles.badge}>
          <h3 className={styles.name}>{member.name}</h3>
          <p className={styles.role}>{member.role}</p>
        </div>
      </div>
    </article>
  )
}




