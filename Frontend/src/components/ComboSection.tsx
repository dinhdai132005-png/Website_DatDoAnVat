import type { ComboItem } from '../types/menu'

type ComboSectionProps = {
  combos: ComboItem[]
  currency: (value: number) => string
}

function ComboSection({ combos, currency }: ComboSectionProps) {
  return (
    <section className="combo-section" id="combo">
      <div className="section-heading combo-heading">
        <span>Combo chọn nhanh</span>
        <h2>Chốt combo gọn, rõ khẩu phần và dễ đặt trong một lượt nhìn.</h2>
        <p className="combo-heading-text">
          Tất cả combo đều được chuẩn bị trực tiếp tại HoaKyFood để khách nhận tại quầy hoặc tài xế
          đến quầy lấy.
        </p>
      </div>

      <div className="combo-grid">
        {combos.map((combo) => {
          const meta = combo.serves || combo.savingText || combo.occasion

          return (
            <article
              key={combo.id}
              className={`combo-card-shell${combo.featured || combo.emphasis === 'hero' ? ' combo-card-shell--featured' : ''}`}
            >
              <div className="combo-card-media">
                <img src={combo.imageSrc} alt={combo.imageAlt} loading="lazy" decoding="async" />
              </div>

              <div className="combo-card-body">
                <div className="combo-card-head">
                  <span className="combo-label">{combo.label}</span>
                  {combo.savingText ? <span className="combo-saving">{combo.savingText}</span> : null}
                </div>

                <div className="combo-copy">
                  <h3>{combo.title}</h3>
                  {meta ? <span className="combo-serves">{meta}</span> : null}
                </div>

                <div className="combo-card-footer">
                  <div className="combo-price-copy">
                    <strong>{currency(combo.price)}</strong>
                    <span>Chuẩn bị tại quầy HoaKyFood</span>
                  </div>
                  <button className="primary-button">Đặt ngay</button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ComboSection
