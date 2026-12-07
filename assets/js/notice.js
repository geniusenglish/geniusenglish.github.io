/* ===========================
   NOTICE LIST
=========================== */

const notices = [

    


{
    id: "notice_261207",
    date: "2026.12.07",
    category: "수업안내",
    title: "겨울방학 영어 글쓰기 특강 안내",
    description:
        "미국인 원어민 선생님과 함께하는 7단계 Writing Process! 주제별 글쓰기와 영어 발표까지 경험하는 겨울방학 특강입니다.",
    link: "notice/notice_261207.html"
},



{
    id: "notice_261204",
    date: "2026.12.04",
    category: "학원소식",
    title: "12월 SR Test 기간 안내",
    description:
        "12월 SR Test는 12월 28일(월)부터 12월 30일(수)까지 진행됩니다.",
    link: "notice/notice_261204.html"
},

{
    id: "notice_261203",
    date: "2026.12.03",
    category: "학원소식",
    title: "연말·신정 휴원 안내",
    description:
        "12월 31일(목)부터 1월 3일(일)까지 휴원하며, 1월 4일(월)부터 정상 수업을 진행합니다.",
    link: "notice/notice_261203.html"
},
    {
        id: "notice_261117",
        date: "2026.11.17",
        category: "수업안내",
        title: "12월 그룹 라이팅 수업 안내",
        description:
            "12월부터 그룹 라이팅 수업은 Write Right 1 교재를 활용하여 진행됩니다.",
        link: "notice/notice_261117.html"
    },
    {
        id: "notice_261116",
        date: "2026.11.16",
        category: "수업안내",
        title: "11월 SR Test 기간 안내",
        description:
            "11월 SR Test 기간과 테스트 관련 안내사항을 확인해주세요.",
        link: "notice/notice_261116.html"
    },
    {
        id: "notice_261101",
        date: "2026.11.01",
        category: "수업안내",
        title: "11월 그룹 라이팅 클래스 안내",
        description:
            "11월에도 원서를 활용한 그룹 라이팅 수업이 진행됩니다.",
        link: "notice/notice_261101.html"
    },
    
    {
        id: "notice_261015",
        date: "2026.10.15",
        category: "수업안내",
        title: "10월 SR Test 기간 안내",
        description:
            "10월 SR Test 기간과 테스트 관련 안내사항을 확인해주세요.",
        link: "notice/notice_261015.html"
    },
    {
        id: "notice_261001",
        date: "2026.10.01",
        category: "수업안내",
        title: "10월 그룹 라이팅 클래스 안내",
        description:
            "10월에도 원서를 활용한 그룹 라이팅 수업이 진행됩니다.",
        link: "notice/notice_261001.html"
    },
    {
        id: "notice_260915",
        date: "2026.09.15",
        category: "학원소식",
        title: "2026 추석 휴원 일정 안내",
        description:
            "2026년 추석을 맞아 학원 휴원 일정을 안내드립니다.",
        link: "notice/notice_260915.html"
    },

    {
        id: "notice_260914",
        date: "2026.09.14",
        category: "수업안내",
        title: "9월 SR Test 기간 안내",
        description:
            "9월 SR Test 기간과 테스트 관련 안내사항을 확인해주세요.",
        link: "notice/notice_260914.html"
    },
    {
        id: "notice_260908",
        date: "2026.09.08",
        category: "수업안내",
        title: "9월 그룹 라이팅 클래스 안내",
        description:
            "9월에도 원서를 활용한 그룹 라이팅 수업이 진행됩니다. Story와 Nonfiction 원서를 통해 읽기와 쓰기를 자연스럽게 연결합니다.",
        link: "notice/notice_260908.html"
    }

];


/* ===========================
   NOTICE ELEMENTS
=========================== */

const noticeList = document.getElementById("noticeList");
const noticeEmpty = document.getElementById("noticeEmpty");
const filterButtons = document.querySelectorAll(".filter-btn");


/* ===========================
   NOTICE RENDER
=========================== */

function renderNotices(category = "all") {

    noticeList.innerHTML = "";

    const filteredNotices =
        category === "all"
            ? notices
            : notices.filter(notice => notice.category === category);


    /* 공지사항이 없는 경우 */

    if (filteredNotices.length === 0) {

        noticeEmpty.style.display = "block";

        return;

    }

    noticeEmpty.style.display = "none";


    /* 공지사항 출력 */

    filteredNotices.forEach(notice => {

        const item = document.createElement("a");

        item.href = notice.link;

        item.className = "notice-item";


        item.innerHTML = `

            <div class="notice-date">
                ${notice.date}
            </div>

            <div class="notice-content">

                <div class="notice-meta">

                    <span class="notice-category">
                        ${notice.category}
                    </span>

                </div>

                <h2>
                    ${notice.title}
                </h2>

                <p>
                    ${notice.description}
                </p>

            </div>

            <div class="notice-arrow">

                <i class="fa-solid fa-chevron-right"></i>

            </div>

        `;


        noticeList.appendChild(item);

    });

}


/* ===========================
   CATEGORY FILTER
=========================== */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category =
            button.dataset.category;

        renderNotices(category);

    });

});


/* ===========================
   INITIAL RENDER
=========================== */

renderNotices();