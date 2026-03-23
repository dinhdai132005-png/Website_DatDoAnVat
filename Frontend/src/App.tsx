import { useMemo, useState } from 'react'
import './App.css'
import ComboSection from './components/ComboSection'
import {
  categories,
  combos,
  currency,
  heroStats,
  heroVisual,
  menuItems,
  processSteps,
  reviews,
} from './constants/mockData'

type PriceRange = 'all' | 'under-50' | '50-100' | 'over-100'
type AvailabilityFilter = 'all' | 'available' | 'sold-out'
type SortBy = 'popular' | 'price-asc' | 'price-desc' | 'newest'

const priceRangeOptions: Array<{ value: PriceRange; label: string }> = [
  { value: 'all', label: 'Tất cả mức giá' },
  { value: 'under-50', label: 'Dưới 50k' },
  { value: '50-100', label: '50k - 100k' },
  { value: 'over-100', label: 'Trên 100k' },
]

const availabilityOptions: Array<{ value: AvailabilityFilter; label: string }> = [
  { value: 'all', label: 'Tất cả trạng thái' },
  { value: 'available', label: 'Còn hàng' },
  { value: 'sold-out', label: 'Hết hàng' },
]

const sortOptions: Array<{ value: SortBy; label: string }> = [
  { value: 'popular', label: 'Phổ biến' },
  { value: 'price-asc', label: 'Giá tăng dần' },
  { value: 'price-desc', label: 'Giá giảm dần' },
  { value: 'newest', label: 'Mới nhất' },
]

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategoryId, setSelectedCategoryId] = useState('all')
  const [selectedPriceRange, setSelectedPriceRange] = useState<PriceRange>('all')
  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityFilter>('all')
  const [sortBy, setSortBy] = useState<SortBy>('popular')

  const featuredItems = useMemo(
    () => menuItems.filter((item) => item.featured).slice(0, 4),
    [],
  )

  const heroFeaturedItem = featuredItems[0] ?? menuItems[0]

  const filteredMenuItems = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    const filteredItems = menuItems.filter((item) => {
      const matchesSearch =
        normalizedSearch.length === 0 || item.name.toLowerCase().includes(normalizedSearch)

      const matchesCategory = selectedCategoryId === 'all' || item.categoryId === selectedCategoryId

      const matchesPriceRange =
        selectedPriceRange === 'all' ||
        (selectedPriceRange === 'under-50' && item.price < 50000) ||
        (selectedPriceRange === '50-100' && item.price >= 50000 && item.price <= 100000) ||
        (selectedPriceRange === 'over-100' && item.price > 100000)

      const matchesAvailability =
        availabilityFilter === 'all' ||
        (availabilityFilter === 'available' && item.isAvailable) ||
        (availabilityFilter === 'sold-out' && !item.isAvailable)

      return matchesSearch && matchesCategory && matchesPriceRange && matchesAvailability
    })

    return [...filteredItems].sort((left, right) => {
      if (sortBy === 'price-asc') {
        return left.price - right.price
      }

      if (sortBy === 'price-desc') {
        return right.price - left.price
      }

      if (sortBy === 'newest') {
        if (Boolean(right.isNew) !== Boolean(left.isNew)) {
          return Number(Boolean(right.isNew)) - Number(Boolean(left.isNew))
        }

        return right.price - left.price
      }

      if (Boolean(right.featured) !== Boolean(left.featured)) {
        return Number(Boolean(right.featured)) - Number(Boolean(left.featured))
      }

      if (right.price !== left.price) {
        return right.price - left.price
      }

      return left.name.localeCompare(right.name, 'vi')
    })
  }, [availabilityFilter, searchTerm, selectedCategoryId, selectedPriceRange, sortBy])

  const selectedCategoryName =
    selectedCategoryId === 'all'
      ? 'Tất cả danh mục'
      : categories.find((category) => category.id === selectedCategoryId)?.name ?? 'Tất cả danh mục'

  const resultSummary = `${filteredMenuItems.length} món • ${selectedCategoryName}`

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="topbar-main">
          <div className="brand-lockup">
            <div className="brand-mark" aria-hidden="true">
              HK
            </div>
            <div>
              <p className="brand-name">HoaKyFood</p>
              <p className="brand-subtitle">Fast-casual kitchen</p>
            </div>
          </div>

          <nav className="nav-links" aria-label="Điều hướng chính">
            <a href="#home">Trang chủ</a>
            <a href="#menu">Thực đơn</a>
            <a href="#combo">Combo</a>
            <a href="#tracking">Theo dõi đơn</a>
            <a href="#contact">Liên hệ</a>
          </nav>

          <div className="nav-actions">
            <a className="icon-button" href="#menu" aria-label="Mở khu vực thực đơn">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
                <circle cx="11" cy="11" r="5.5" stroke="currentColor" strokeWidth="1.8" />
                <path d="M15.2 15.2L19 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </a>
            <button className="cart-pill" aria-label="Giỏ hàng có 3 món">
              <span className="cart-pill-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M3.75 5.5H5.6L7.1 13a1 1 0 0 0 .98.8h7.62a1 1 0 0 0 .96-.73l1.36-4.82H7.05" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="9.4" cy="18.2" r="1.35" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="16.8" cy="18.2" r="1.35" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </span>
              <span className="cart-pill-label">Giỏ hàng</span>
              <span className="cart-pill-count">3</span>
            </button>
          </div>
        </div>

        <nav className="mobile-quick-nav" aria-label="Lối tắt mobile">
          <a href="#menu">Thực đơn</a>
          <a href="#combo">Combo</a>
          <a href="#tracking">Theo dõi đơn</a>
          <a href="#contact">Liên hệ</a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <span className="eyebrow">Chuẩn bị trực tiếp tại cửa hàng • Hot hôm nay</span>
            <h1>Đặt món nhanh, nhận trọn vị nóng tại HoaKyFood.</h1>
            <p className="hero-text">
              Thực đơn fast food được chế biến ngay tại quầy với quy trình gọn, sạch và ổn định.
              Bạn chọn món online, cửa hàng bắt đầu chuẩn bị, rồi nhận tại quầy hoặc để tài xế đến
              quầy lấy đơn giao đi.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#menu">
                Xem thực đơn
              </a>
              <a className="secondary-button" href="#combo">
                Xem combo ưu đãi
              </a>
            </div>

            <div className="trust-row">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual" aria-label="Minh hoạ món ăn nổi bật">
            <img className="hero-image" src={heroVisual.imageSrc} alt={heroVisual.alt} />
            <div className="hero-visual-overlay" />
            <div className="plate-card main-plate">
              <span className="plate-badge">{heroFeaturedItem?.tag ?? 'Best seller'}</span>
              <h2>{heroFeaturedItem?.name ?? 'Combo Burger Prime'}</h2>
              <p>{heroFeaturedItem?.description ?? 'Burger bò nướng, khoai lắc bơ tỏi và soda chanh yuzu.'}</p>
              <div className="plate-price-row">
                <strong>{currency(heroFeaturedItem?.price ?? 129000)}</strong>
                <button>Thêm vào giỏ</button>
              </div>
            </div>
            <div className="floating-note top-note">Chế biến nóng theo từng đơn</div>
          </div>
        </section>

        <section className="category-section">
          <div className="section-heading">
            <span>Danh mục nổi bật</span>
            <h2>Đi thẳng vào nhóm món bạn đang thèm.</h2>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <a key={category.id} className="category-chip" href="#menu">
                <span className="category-icon" aria-hidden="true">
                  {category.icon}
                </span>
                <span>
                  <strong>{category.name}</strong>
                  <small>{category.description}</small>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="menu-section" id="menu">
          <div className="section-heading split-heading">
            <div>
              <span>Trang danh sách món</span>
              <h2>Tìm món theo nhu cầu, lọc nhanh theo giá và trạng thái phục vụ.</h2>
            </div>
            <a href="#tracking">Theo dõi đơn hiện tại</a>
          </div>

          <div className="menu-toolbar" aria-label="Bộ lọc thực đơn">
            <label className="search-field">
              <span>Tìm kiếm món</span>
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Nhập tên món bạn muốn tìm"
              />
            </label>

            <label className="filter-field">
              <span>Danh mục</span>
              <select
                value={selectedCategoryId}
                onChange={(event) => setSelectedCategoryId(event.target.value)}
              >
                <option value="all">Tất cả danh mục</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>Mức giá</span>
              <select
                value={selectedPriceRange}
                onChange={(event) => setSelectedPriceRange(event.target.value as PriceRange)}
              >
                {priceRangeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>Trạng thái</span>
              <select
                value={availabilityFilter}
                onChange={(event) => setAvailabilityFilter(event.target.value as AvailabilityFilter)}
              >
                {availabilityOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-field sort-field">
              <span>Sắp xếp</span>
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value as SortBy)}>
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="menu-results-bar">
            <p className="menu-results-summary">{resultSummary}</p>
            <div className="menu-highlights" aria-label="Tóm tắt nhanh thực đơn">
              <span>{featuredItems.length} món nổi bật</span>
              <span>{menuItems.filter((item) => item.isAvailable).length} món còn hàng</span>
            </div>
          </div>

          {filteredMenuItems.length > 0 ? (
            <div className="menu-grid">
              {filteredMenuItems.map((item) => (
                <article key={item.id} className={`menu-card${item.isAvailable ? '' : ' menu-card--sold-out'}`}>
                  <div className="menu-image">
                    {item.imageSrc ? <img className="menu-image-photo" src={item.imageSrc} alt={item.imageLabel} loading="lazy" /> : null}
                    <span>{item.tag}</span>
                  </div>
                  <div className="menu-content">
                    <div className="menu-card-top">
                      <div>
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                      </div>
                      <div className="menu-badges">
                        {item.isNew ? <span className="menu-status-badge menu-status-badge--new">Mới</span> : null}
                        <span
                          className={`menu-status-badge ${
                            item.isAvailable
                              ? 'menu-status-badge--available'
                              : 'menu-status-badge--sold-out'
                          }`}
                        >
                          {item.isAvailable ? 'Còn hàng' : 'Hết hàng'}
                        </span>
                      </div>
                    </div>

                    <div className="menu-card-footer">
                      <div className="menu-meta-row">
                        <span>{selectedCategoryId === 'all'
                          ? categories.find((category) => category.id === item.categoryId)?.name
                          : selectedCategoryName}</span>
                        <span>{item.prepTime}</span>
                      </div>
                      <div className="menu-meta">
                        <strong>{currency(item.price)}</strong>
                        <button>{item.isAvailable ? 'Chi tiết' : 'Xem món khác'}</button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="menu-empty-state" role="status">
              <strong>Chưa có món phù hợp với bộ lọc hiện tại.</strong>
              <p>Thử xoá bớt từ khoá tìm kiếm hoặc chọn lại danh mục, mức giá và trạng thái.</p>
              <button
                className="secondary-button"
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategoryId('all')
                  setSelectedPriceRange('all')
                  setAvailabilityFilter('all')
                  setSortBy('popular')
                }}
              >
                Đặt lại bộ lọc
              </button>
            </div>
          )}
        </section>

        <ComboSection combos={combos} currency={currency} />

        <section className="story-section">
          <div className="section-heading">
            <span>Điểm khác biệt thương hiệu</span>
            <h2>Một quy trình ngắn, rõ và đáng tin cho mỗi đơn hàng.</h2>
          </div>
          <div className="story-grid">
            <article>
              <h3>Chế biến tại cửa hàng</h3>
              <p>Mỗi món bắt đầu được thực hiện sau khi khách đặt, giữ cảm giác nóng và mới.</p>
            </article>
            <article>
              <h3>Quầy vận hành gọn</h3>
              <p>Menu được tối ưu để chuẩn bị nhanh nhưng vẫn giữ hương vị ổn định.</p>
            </article>
            <article>
              <h3>Giao nhận minh bạch</h3>
              <p>Tài xế đến quầy lấy đơn sau khi món hoàn tất, tránh cảm giác trung gian mơ hồ.</p>
            </article>
          </div>
        </section>

        <section className="steps-section" id="tracking">
          <div className="section-heading">
            <span>Quy trình đặt món</span>
            <h2>4 bước gọn để đi từ cơn đói đến bữa ăn hoàn chỉnh.</h2>
          </div>
          <div className="steps-grid">
            {processSteps.map((step, index) => (
              <article key={step.id} className="step-card">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>
                  <strong>{step.title}</strong>
                  <br />
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="reviews-section">
          <div className="section-heading">
            <span>Khách hàng nói gì</span>
            <h2>Đủ nhanh cho giờ bận, đủ chỉn chu để quay lại lần sau.</h2>
          </div>
          <div className="reviews-grid">
            {reviews.map((review) => (
              <blockquote key={review.author} className="review-card">
                <p>“{review.quote}”</p>
                <footer>{review.author}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="cta-section">
          <p>Sẵn sàng chọn món cho bữa ăn tiếp theo?</p>
          <div className="cta-actions">
            <a className="primary-button" href="#menu">
              Xem thực đơn
            </a>
            <a className="secondary-button" href="#combo">
              Xem combo ưu đãi
            </a>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div>
          <p className="brand-name">HoaKyFood</p>
          <p className="footer-note">
            Bếp fast food chuẩn bị món trực tiếp tại quầy, phục vụ pickup và giao tận nơi.
          </p>
        </div>
        <div>
          <p>18 Nguyễn Trãi, Quận 1, TP.HCM</p>
          <p>08:00 - 22:30 • 1900 6868</p>
        </div>
        <div className="footer-links">
          <a href="#menu">Thực đơn</a>
          <a href="#combo">Combo</a>
          <a href="#tracking">Theo dõi đơn</a>
        </div>
      </footer>
    </div>
  )
}

export default App
