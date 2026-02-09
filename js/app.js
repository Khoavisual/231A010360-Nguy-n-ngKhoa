// Movie data array với ảnh local
const movies = [
    {
        id: 1,
        title: "Inception",
        year: 2010,
        genres: ["Sci-Fi", "Action", "Thriller"],
        poster: "images/img1.jpg",
        description: "Dom Cobb là một tên trộm lành nghề, kẻ có khả năng đánh cắp những bí mật quý giá từ tiềm thức của người khác trong khi họ đang mơ. Đây là kỹ năng hiếm có khiến anh trở thành mục tiêu béo bở trong thế giới gián điệp công nghiệp, nhưng cũng khiến anh trở thành kẻ bị truy nã trên toàn cầu và phải hy sinh tất cả những gì anh yêu thương. Giờ đây, Cobb có cơ hội chuộc lại lỗi lầm. Một nhiệm vụ cuối cùng có thể trao lại cuộc sống bình thường cho anh, nhưng chỉ khi anh có thể hoàn thành điều không tưởng: 'inception' - cấy ghép ý tưởng vào tâm trí người khác thay vì đánh cắp nó.",
        director: "Christopher Nolan",
        cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page", "Tom Hardy", "Ken Watanabe", "Cillian Murphy"]
    },
    {
        id: 2,
        title: "The Shawshank Redemption",
        year: 1994,
        genres: ["Drama"],
        poster: "images/img2.jpg",
        description: "Năm 1947, Andy Dufresne, một chủ ngân hàng trẻ, bị kết án chung thân tại Nhà tù Shawshank vì tội giết vợ và nhân tình của cô, dù anh luôn khẳng định mình vô tội. Tại đây, anh gặp Red, một tù nhân lão luyện chuyên buôn lậu đồ vào tù. Bằng trí thông minh và kiến thức tài chính, Andy dần chiếm được cảm tình của cai ngục và bạn tù, đồng thời thay đổi cuộc sống trong tù bằng thư viện sách. Trong suốt 19 năm tù, Andy không ngừng nuôi hy vọng tự do và lập kế hoạch vượt ngục tinh vi nhất lịch sử điện ảnh.",
        director: "Frank Darabont",
        cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler", "Clancy Brown", "James Whitmore"]
    },
    {
        id: 3,
        title: "The Dark Knight",
        year: 2008,
        genres: ["Action", "Crime", "Drama"],
        poster: "images/img3.jpg",
        description: "Khi Joker, một tên tội phạm tâm thần với nụ cười kinh dị, gieo rắc hỗn loạn và khủng bố lên thành phố Gotham, Batman - biểu tượng công lý - phải đối mặt với thử thách lớn nhất trong sự nghiệp. Joker không quan tâm đến tiền bạc hay quyền lực, hắn chỉ muốn chứng minh rằng ngay cả người tốt nhất cũng có thể trở thành kẻ xấu khi bị dồn vào đường cùng. Cuộc đối đầu giữa Hiệp sĩ Bóng đêm và Hoàng tử Tội phạm của Gotham không chỉ là trận chiến vũ lực mà còn là cuộc chiến tư tưởng về bản chất con người và ranh giới giữa thiện - ác.",
        director: "Christopher Nolan",
        cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine", "Maggie Gyllenhaal", "Gary Oldman"]
    },
    {
        id: 4,
        title: "Pulp Fiction",
        year: 1994,
        genres: ["Crime", "Drama"],
        poster: "images/img4.webp",
        description: "Câu chuyện xen kẽ về nhiều nhân vật trong thế giới tội phạm Los Angeles: Vincent Vega và Jules Winnfield - hai tay sai đi thu nợ cho ông trùm Marsellus Wallace; Butch Coolidge - võ sĩ quyền Anh bị Marsellus ép thua trận; Mia Wallace - vợ nguy hiểm của Marsellus; và cặp đôi Pumpkin và Honey Bunny - kẻ cướp nhà hàng. Các mảnh ghép cuộc đời họ đan xen qua những tình huống bất ngờ, đẫm máu nhưng cũng đầy triết lý và chất black humor đặc trưng của Tarantino.",
        director: "Quentin Tarantino",
        cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson", "Bruce Willis", "Ving Rhames", "Harvey Keitel"]
    },
    {
        id: 5,
        title: "Parasite",
        year: 2019,
        genres: ["Comedy", "Drama", "Thriller"],
        poster: "images/img5.jpg",
        description: "Gia đình nhà Kim sống trong một căn hộ bán âm bán dương tồi tàn ở Seoul, kiếm sống qua ngày bằng những công việc lặt vặt. Cơ hội đến khi con trai cả Ki-woo được giới thiệu làm gia sư cho con gái nhà Park giàu có. Bằng mưu mẹo, Ki-woo lần lượt đưa cả gia đình mình vào làm việc cho nhà Park dưới những danh tính khác nhau. Họ tận hưởng cuộc sống sang trọng như những ký sinh trùng bám vào vật chủ, cho đến một ngày bí mật kinh hoàng trong ngôi nhà được phát hiện, dẫn đến chuỗi biến cố không thể lường trước.",
        director: "Bong Joon Ho",
        cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik", "Park So-dam", "Lee Jung-eun"]
    },
    {
        id: 6,
        title: "Interstellar",
        year: 2014,
        genres: ["Adventure", "Drama", "Sci-Fi"],
        poster: "images/img6.jpg",
        description: "Trong tương lai không xa, Trái Đất đang dần chết đi do nạn đói và biến đổi khí hậu. Cooper, cựu phi công NASA, được giao nhiệm vụ lái tàu vũ trụ Endurance cùng nhóm nhà khoa học đi xuyên qua hố sâu (wormhole) gần Sao Thổ để tìm hành tinh mới cho nhân loại. Cuộc hành trình không chỉ là thách thức về khoa học kỹ thuật mà còn là trải nghiệm cảm xúc sâu sắc về tình phụ tử, khi Cooper phải lựa chọn giữa sứ mệnh cứu nhân loại và lời hứa trở về với con gái Murph. Thời gian trôi nhanh hơn ngoài vũ trụ, mỗi giờ trên hành tinh xa có thể là nhiều năm trên Trái Đất.",
        director: "Christopher Nolan",
        cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine", "Bill Irwin", "Ellen Burstyn"]
    },
    {
        id: 7,
        title: "The Godfather",
        year: 1972,
        genres: ["Crime", "Drama"],
        poster: "images/img7.webp",
        description: "Câu chuyện về gia tộc mafia Corleone gốc Sicily tại New York, tập trung vào quá trình chuyển giao quyền lực từ Don Vito Corleone (cha) sang Michael Corleone (con). Ban đầu, Michael - cựu chiến binh Thế chiến II - muốn thoát khỏi thế giới tội phạm của gia đình. Nhưng sau khi cha bị ám sát hụt, Michael buộc phải nhảy vào cuộc chiến giành quyền kiểm soát và bảo vệ gia đình. Từ một người lính lương thiện, Michael dần biến thành ông trùm tàn nhẫn không kém cha mình, thực hiện những vụ thanh trừng đẫm máu để củng cố đế chế Corleone.",
        director: "Francis Ford Coppola",
        cast: ["Marlon Brando", "Al Pacino", "James Caan", "Diane Keaton", "Robert Duvall", "Talia Shire"]
    },
    {
        id: 8,
        title: "Avengers: Endgame",
        year: 2019,
        genres: ["Action", "Adventure", "Sci-Fi"],
        poster: "images/img8.jpg",
        description: "Sau sự kiện Thanos búng tay xóa sổ nửa vũ trụ trong Avengers: Infinity War, những siêu anh hùng còn sống sót phải đối mặt với thất bại nặng nề và mất mát không gì bù đắp nổi. 5 năm sau, Scott Lang (Ant-Man) thoát khỏi Vương quốc Lượng tử và mang đến hy vọng mới: du hành thời gian. Các Avengers tập hợp lần cuối, thực hiện nhiệm vụ liều lĩnh: quay ngược thời gian để thu thập các Viên đá Vô cực trước khi Thanos làm điều đó, nhằm hồi sinh những người đã mất và khôi phục trật tự vũ trụ.",
        director: "Anthony Russo, Joe Russo",
        cast: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Chris Hemsworth", "Scarlett Johansson", "Jeremy Renner"]
    },
    {
        id: 9,
        title: "La La Land",
        year: 2016,
        genres: ["Comedy", "Drama", "Music"],
        poster: "images/img9.jpg",
        description: "Mia, một nữ diễn viên trẻ phục vụ bàn tại quán cà phê trong phim trường Hollywood, mơ ước trở thành ngôi sao điện ảnh. Sebastian, một nghệ sĩ piano jazz có tài nhưng cứng đầu, khao khát mở câu lạc bộ jazz truyền thống giữa thời đại nhạc jazz đang chết dần. Hai con người đầy hoài bão gặp nhau ở Los Angeles, yêu nhau và cùng nhau theo đuổi giấc mơ nghệ thuật. Nhưng thành công thường đòi hỏi sự hy sinh, và họ phải đối mặt với câu hỏi: liệu tình yêu và đam mê có thể cùng tồn tại?",
        director: "Damien Chazelle",
        cast: ["Ryan Gosling", "Emma Stone", "John Legend", "Rosemarie DeWitt", "J.K. Simmons", "Finn Wittrock"]
    },
    {
        id: 10,
        title: "The Matrix",
        year: 1999,
        genres: ["Action", "Sci-Fi"],
        poster: "images/img10.jpg",
        description: "Thomas Anderson, một lập trình viên máy tính ban ngày và hacker mạng ban đêm với biệt hiệu Neo, luôn nghi ngờ về thực tại. Anh được dẫn dắt bởi Morpheus - thủ lĩnh nhóm kháng chiến chống lại cỗ máy AI thống trị loài người. Morpheus tiết lộ sự thật kinh hoàng: thế giới Neo đang sống chỉ là Ma trận (Matrix) - một chương trình mô phỏng thực tại do cỗ máy tạo ra để giam giữ tâm trí con người, trong khi cơ thể họ bị khai thác năng lượng. Neo được lựa chọn: viên thuốc xanh để quên mọi chuyện, hay viên thuốc đỏ để thấy sự thật và chiến đấu cho tự do.",
        director: "The Wachowskis",
        cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving", "Joe Pantoliano", "Gloria Foster"]
    },
    {
        id: 11,
        title: "Forrest Gump",
        year: 1994,
        genres: ["Drama", "Romance"],
        poster: "images/img11.jpg",
        description: "Forrest Gump, người đàn ông có IQ chỉ 75 nhưng trái tim vàng, kể lại cuộc đời phi thường của mình khi ngồi đợi xe buýt. Từ một cậu bé chân cong phải đeo nẹp, Forrest trở thành cầu thủ bóng bầu dục xuất sắc, binh nhất dũng cảm trong chiến tranh Việt Nam, tay vợt bóng bàn đại diện Mỹ, thuyền trưởng tàu tôm, triệu phú kinh doanh tôm, và chạy xuyên nước Mỹ. Dù tham gia vào nhiều sự kiện lịch sử quan trọng của nước Mỹ thế kỷ 20, trái tim Forrest chỉ hướng về một người: Jenny, cô bé thời thơ ấu và tình yêu cả đời của anh.",
        director: "Robert Zemeckis",
        cast: ["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field", "Mykelti Williamson", "Michael Conner Humphreys"]
    },
    {
        id: 12,
        title: "Spirited Away",
        year: 2001,
        genres: ["Animation", "Adventure", "Family"],
        poster: "images/img12.jpg",
        description: "Chihiro, cô bé 10 tuổi bướng bỉnh, vô tình lạc vào thế giới tâm linh đầy ma quái khi bố mẹ cô bị biến thành lợn vì ăn đồ cúng. Để cứu bố mẹ và trở về thế giới loài người, Chihiro buộc phải làm việc tại nhà tắm của phù thủy Yubaba, nơi các vị thần đến nghỉ ngơi. Ở đây, cô gặp Haku - chàng trai bí ẩn luôn bảo vệ cô, và nhiều sinh vật kỳ lạ. Chihiro phải học cách sống tự lập, dũng cảm đối mặt với thử thách, và quan trọng nhất là không quên tên thật của mình - điều duy nhất giúp cô không bị mắc kẹt mãi mãi trong thế giới tâm linh.",
        director: "Hayao Miyazaki",
        cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki", "Takashi Naito", "Yasuko Sawaguchi", "Tatsuya Gashuin"]
    }
];

// App state
const state = {
    selectedGenres: [],
    searchQuery: "",
    filteredMovies: [...movies],
    isDarkMode: localStorage.getItem('darkMode') === 'true'
};

// DOM Elements
const moviesContainer = document.getElementById('movies-container');
const genreFilter = document.getElementById('genre-filter');
const searchInput = document.getElementById('search-input');
const themeToggle = document.getElementById('theme-toggle');
const themeLabel = document.getElementById('theme-label');
const resetFiltersBtn = document.getElementById('reset-filters');
const movieModal = document.getElementById('movie-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');
const totalMoviesEl = document.getElementById('total-movies');
const displayedMoviesEl = document.getElementById('displayed-movies');

// Initialize app
function initApp() {
    // Set initial theme
    if (state.isDarkMode) {
        document.body.classList.add('dark-mode');
        themeToggle.checked = true;
        themeLabel.textContent = 'Chế độ tối';
    } else {
        themeLabel.textContent = 'Chế độ sáng';
    }
    
    // Display all movies initially
    displayMovies(movies);
    
    // Initialize genre filters
    initGenreFilters();
    
    // Update movie counts
    updateMovieCounts();
    
    // Set up event listeners
    setupEventListeners();
}

// Display movies in the grid
function displayMovies(moviesArray) {
    moviesContainer.innerHTML = '';
    
    if (moviesArray.length === 0) {
        moviesContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-film"></i>
                <h3>Không tìm thấy phim nào</h3>
                <p>Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
            </div>
        `;
        return;
    }
    
    moviesArray.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-year">${movie.year}</p>
                <div class="movie-genres">
                    ${movie.genres.map(genre => `<span class="genre-tag">${genre}</span>`).join('')}
                </div>
            </div>
        `;
        
        movieCard.addEventListener('click', () => openMovieModal(movie));
        moviesContainer.appendChild(movieCard);
    });
}

// Initialize genre filter checkboxes
function initGenreFilters() {
    // Get all unique genres from movies
    const allGenres = [...new Set(movies.flatMap(movie => movie.genres))];
    allGenres.sort();
    
    // Create checkbox for each genre
    allGenres.forEach(genre => {
        const genreOption = document.createElement('div');
        genreOption.className = 'genre-option';
        genreOption.innerHTML = `
            <input type="checkbox" id="genre-${genre}" value="${genre}">
            <label for="genre-${genre}">${genre}</label>
        `;
        
        genreFilter.appendChild(genreOption);
        
        // Add event listener to checkbox
        const checkbox = genreOption.querySelector('input');
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                state.selectedGenres.push(genre);
            } else {
                state.selectedGenres = state.selectedGenres.filter(g => g !== genre);
            }
            filterMovies();
        });
    });
}

// Filter movies based on selected genres and search query
function filterMovies() {
    let filtered = [...movies];
    
    // Filter by selected genres
    if (state.selectedGenres.length > 0) {
        filtered = filtered.filter(movie => 
            state.selectedGenres.some(genre => movie.genres.includes(genre))
        );
    }
    
    // Filter by search query
    if (state.searchQuery.trim() !== '') {
        const query = state.searchQuery.toLowerCase();
        filtered = filtered.filter(movie => 
            movie.title.toLowerCase().includes(query)
        );
    }
    
    state.filteredMovies = filtered;
    displayMovies(filtered);
    updateMovieCounts();
}

// Update movie count display
function updateMovieCounts() {
    totalMoviesEl.textContent = movies.length;
    displayedMoviesEl.textContent = state.filteredMovies.length;
}

// Open movie modal with details
function openMovieModal(movie) {
    modalBody.innerHTML = `
        <div class="modal-movie-details">
            <img src="${movie.poster}" alt="${movie.title}" class="modal-poster">
            <div class="modal-info">
                <h2>${movie.title}</h2>
                <p class="modal-year">${movie.year}</p>
                <p><span class="modal-label">Đạo diễn:</span> ${movie.director}</p>
                <p><span class="modal-label">Diễn viên:</span> ${movie.cast.join(', ')}</p>
                <span class="modal-label">Thể loại:</span>
                <div class="modal-genres">
                    ${movie.genres.map(genre => `<span class="genre-tag">${genre}</span>`).join('')}
                </div>
                <span class="modal-label">Mô tả:</span>
                <p class="modal-description">${movie.description}</p>
            </div>
        </div>
    `;
    
    movieModal.style.display = 'flex';
}

// Setup event listeners
function setupEventListeners() {
    // Search input with debounce
    searchInput.addEventListener('input', debounce(function() {
        state.searchQuery = this.value.trim();
        filterMovies();
    }, 300));
    
    // Theme toggle
    themeToggle.addEventListener('change', function() {
        state.isDarkMode = this.checked;
        document.body.classList.toggle('dark-mode', state.isDarkMode);
        
        if (state.isDarkMode) {
            themeLabel.textContent = 'Chế độ tối';
            localStorage.setItem('darkMode', 'true');
        } else {
            themeLabel.textContent = 'Chế độ sáng';
            localStorage.setItem('darkMode', 'false');
        }
    });
    
    // Reset filters button
    resetFiltersBtn.addEventListener('click', () => {
        // Clear search
        searchInput.value = '';
        state.searchQuery = '';
        
        // Clear genre checkboxes
        const checkboxes = document.querySelectorAll('#genre-filter input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        
        // Reset state
        state.selectedGenres = [];
        state.filteredMovies = [...movies];
        
        // Display all movies
        displayMovies(movies);
        updateMovieCounts();
    });
    
    // Close modal
    closeModal.addEventListener('click', () => {
        movieModal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === movieModal) {
            movieModal.style.display = 'none';
        }
    });
}

// Debounce function for search optimization
function debounce(func, delay) {
    let timeoutId;
    return function() {
        const context = this;
        const args = arguments;
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(context, args);
        }, delay);
    };
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);