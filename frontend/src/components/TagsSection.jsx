export default function TagsSection({
  title,
  items,
  type
}) {

  return (
    <>
      <div className="section-label">
        {title}
      </div>

      <div className="tag-row">

        {
          items.length === 0
          ?
          <span className="tag-empty">
            None
          </span>

          :
          items.map((item,index)=>(
            <span
              key={index}
              className={
                type === "invalid"
                ?
                "tag tag-invalid"
                :
                "tag tag-duplicate"
              }
            >
              {item}
            </span>
          ))
        }

      </div>
    </>
  );
}