// Xử lý slider cho banner quảng cáo
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-item');
const totalSlides = slides.length;
const carouselInner = document.getElementById('carousel-inner');

function showSlide(index) {
    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }
    
    // Dịch chuyển carousel container
    const offset = -currentSlide * 100;
    if(carouselInner) {
        carouselInner.style.transform = `translateX(${offset}%)`;
    }
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Tự động chạy slider mỗi 3 giây
if(carouselInner) {
    setInterval(nextSlide, 3000);
}

// Xử lý chọn option (màu sắc, size) trong trang product.html
const optionButtons = document.querySelectorAll('.option-buttons button');
optionButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        // Xóa class active của các button cùng nhóm
        const siblings = this.parentElement.querySelectorAll('button');
        siblings.forEach(s => s.classList.remove('active'));
        
        // Thêm class active cho button được click
        this.classList.add('active');
    });
});

// Chức năng đổi ảnh thumbnail ở trang chi tiết
const thumbnails = document.querySelectorAll('.thumbnail-list img');
const mainImage = document.querySelector('.main-image');

if (thumbnails.length > 0 && mainImage) {
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            // Đổi viền active
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Đổi ảnh chính
            mainImage.src = this.src;
        });
    });
}

// ==========================================
// LOGIC XỬ LÝ TRANG CHI TIẾT SẢN PHẨM (ĐỘNG)
// ==========================================

// 1. "Cơ sở dữ liệu" nhỏ chứa thông tin các sản phẩm
const products = [
    {
        id: 1,
        name: "Loa bluetooth HM-805 Không Dây Công Suất Khủng Âm Hay Bass Căng Âm Thanh Siêu Trầm Chống nước",
        price: "225.000₫",
        sold: "Đã bán 1.2k",
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mmrs4b2xtvyg07.webp"
    },
    {
        id: 2,
        name: "Tai Nghe Chụp Tai Bluetooth Chống Ồn Cao Cấp",
        price: "₫299.000",
        sold: "Đã bán 5.4k",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 3,
        name: "Tai Nghe Không Dây TWS Phiên Bản Mới Nhất 2024",
        price: "₫120.000",
        sold: "Đã bán 890",
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 4,
        name: "Điện Thoại Smartphone Màn Hình Lớn 6.5 inch Cấu Hình Mạnh",
        price: "₫3.450.000",
        sold: "Đã bán 2.1k",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 5,
        name: "Máy Ảnh Kỹ Thuật Số Vintage Retro Thích Hợp Du Lịch",
        price: "₫1.250.000",
        sold: "Đã bán 340",
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 6,
        name: "Đồng Hồ Thông Minh Màn Hình Cảm Ứng Theo Dõi Sức Khỏe",
        price: "₫450.000",
        sold: "Đã bán 4.2k",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 7,
        name: "Balo Nam Nữ Thời Trang Đi Học Đi Làm Chống Nước",
        price: "₫189.000",
        sold: "Đã bán 1.1k",
        image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 8,
        name: "Kính Mát Râm Thời Trang Chống Tia UV Cao Cấp",
        price: "₫95.000",
        sold: "Đã bán 3.8k",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80"
    }
];

// 2. Chức năng load dữ liệu khi vào trang product.html
function loadProductData() {
    // Kiểm tra xem chúng ta có đang ở trang product.html không
    if (window.location.pathname.includes("product.html")) {
        
        // Đọc tham số '?id=' từ thanh địa chỉ (URL)
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        
        if (productId) {
            // Tìm sản phẩm trong mảng 'products' có id khớp với id trên URL
            const product = products.find(p => p.id == productId);
            
            if (product) {
                // Thay thế nội dung HTML bằng dữ liệu của sản phẩm vừa tìm được
                document.getElementById('product-title').innerText = product.name;
                document.getElementById('product-price').innerText = product.price;
                document.getElementById('product-sold').innerText = product.sold;
                document.getElementById('product-main-image').src = product.image;
                document.getElementById('breadcrumb-name').innerText = product.name;
                
                // Thay đổi ảnh thumbnail bên dưới cho khớp với sản phẩm hiện tại
                const thumbImages = document.querySelectorAll('.thumbnail-list img');
                if (thumbImages.length > 0) {
                    thumbImages[0].src = product.image;
                    // Ẩn các ảnh thumbnail thừa (vì hiện tại mỗi sản phẩm chỉ có 1 ảnh)
                    for(let i = 1; i < thumbImages.length; i++) {
                        thumbImages[i].style.display = 'none';
                    }
                }
                
                // Cập nhật thẻ <title> của trang web
                document.title = product.name + " - Shopee Clone";
            } else {
                // Nếu id không tồn tại
                document.getElementById('product-title').innerText = "Sản phẩm không tồn tại";
            }
        } else {
            document.getElementById('product-title').innerText = "Không tìm thấy sản phẩm";
        }
    }
}

// Chạy ngay hàm load dữ liệu
loadProductData();
