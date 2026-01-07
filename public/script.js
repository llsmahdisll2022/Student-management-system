// مدیریت تم تاریک
// ذخیره تم فعلی در متغیر
let currentTheme = localStorage.getItem('theme') || 'dark';

// تابع برای تنظیم تم
function setTheme(theme) {
    // اعمال تم به المان روت (HTML)
    document.documentElement.setAttribute('data-theme', theme);
    // ذخیره تم در حافظه محلی
    localStorage.setItem('theme', theme);
    // دریافت دکمه تغییر تم
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        // تغییر متن دکمه بسته به تم فعلی
        themeToggle.innerHTML = theme === 'light' ? 
            '<i class="fas fa-moon"></i> تم تاریک' : 
            '<i class="fas fa-sun"></i> تم روشن';
    }
}

// تغییر تم هنگام بارگذاری صفحه
document.addEventListener('DOMContentLoaded', function() {
    // تنظیم تم پیش‌فرض یا تم ذخیره شده
    setTheme(currentTheme);
    
    // دریافت دکمه تغییر تم
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        // اضافه کردن رویداد کلیک به دکمه تغییر تم
        themeToggle.addEventListener('click', function() {
            // تغییر وضعیت تم فعلی
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            // اعمال تم جدید
            setTheme(currentTheme);
        });
    }
});

// مدیریت ناوبری بین بخش‌ها
// اضافه کردن رویداد کلیک به تمام دکمه‌های ناوبری
document.querySelectorAll('.nav-btn').forEach(button => {
    button.addEventListener('click', function() {
        // حذف کلاس فعال از همه دکمه‌های ناوبری
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // اضافه کردن کلاس فعال به دکمه کلیک شده
        this.classList.add('active');
        
        // نمایش بخش مربوط به دکمه کلیک شده
        const sectionId = this.getAttribute('data-section');
        // حذف کلاس فعال از تمام بخش‌ها
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        // اضافه کردن کلاس فعال به بخش مربوطه
        document.getElementById(`${sectionId}-section`).classList.add('active');
    });
});

// مدال‌ها
const modals = {
    student: document.getElementById('modal'),
    note: document.getElementById('noteModal'),
    task: document.getElementById('taskModal')
};

const openModal = async (type) => {
    // بستن همه مدال‌ها
    Object.values(modals).forEach(modal => {
        modal.classList.remove('active');
    });
    
    // اگر مدال یادداشت یا وظیفه باشد، ابتدا لیست دانشجویان را بارگذاری کن
    if (type === 'note' || type === 'task') {
        await loadStudentsForSelect(type);
    }
    
    // باز کردن مدال مورد نظر
    modals[type].classList.add('active');
};

const closeModal = (type) => {
    modals[type].classList.remove('active');
    // ریست کردن فرم
    document.getElementById(`${type === 'student' ? 'modalForm' : type + 'Form'}`).reset();
};

// بستن مدال با کلیک روی ×
document.querySelectorAll('.close, .cancel').forEach(element => {
    element.addEventListener('click', function() {
        const modal = this.closest('.modal');
        modal.classList.remove('active');
        // ریست کردن فرم
        const form = modal.querySelector('form');
        if (form) form.reset();
    });
});

// بستن مدال با کلیک روی پس‌زمینه
window.addEventListener('click', function(event) {
    Object.values(modals).forEach(modal => {
        if (event.target === modal) {
            modal.classList.remove('active');
            // ریست کردن فرم
            const form = modal.querySelector('form');
            if (form) form.reset();
        }
    });
});

// اضافه کردن رویداد به دکمه‌های افزودن
document.getElementById('addStudentBtn').addEventListener('click', () => openModal('student'));
document.getElementById('addNoteBtn').addEventListener('click', async () => {
    await openModal('note');
});
document.getElementById('addTaskBtn').addEventListener('click', async () => {
    await openModal('task');
});

// تابع برای بارگذاری داده‌ها از API
async function fetchData(endpoint) {
    try {
        // ساختن URL کامل برای درخواست
        const url = `/api/${endpoint}`;
        console.log('در حال درخواست از:', url);
        
        const response = await fetch(url);
        
        // بررسی وضعیت پاسخ
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log('داده دریافت شده:', result);
        
        // بازگرداندن داده یا آرایه خالی
        return Array.isArray(result.data) ? result.data : [];
    } catch (error) {
        console.error('خطا در بارگذاری داده‌ها:', error);
        
        // نمایش یک پیام خطا به کاربر
        if (endpoint !== 'students') { // فقط برای یادداشت‌ها و وظایف یک پیام نمایش دهیم
            alert(`خطا در بارگذاری ${endpoint === 'notes' ? 'یادداشت‌ها' : 'وظایف'}: ${error.message}`);
        }
        
        return [];
    }
}

// تابع برای ارسال داده به API
async function postData(endpoint, data) {
    try {
        const response = await fetch(`/api/${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('خطا در ارسال داده:', error);
        throw error;
    }
}

// تابع برای بروزرسانی داده
async function updateData(endpoint, id, data) {
    try {
        const response = await fetch(`/api/${endpoint}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('خطا در بروزرسانی داده:', error);
        throw error;
    }
}

// تابع برای حذف داده
async function deleteData(endpoint, id) {
    try {
        const response = await fetch(`/api/${endpoint}/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('خطا در حذف داده:', error);
        throw error;
    }
}

// تابع برای تغییر وضعیت وظیفه
async function toggleTaskStatus(id) {
    try {
        const response = await fetch(`/api/tasks/${id}/toggle`, {
            method: 'PUT'
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('خطا در تغییر وضعیت وظیفه:', error);
        throw error;
    }
}

// نمایش دانشجویان
async function loadStudents() {
    const students = await fetchData('students');
    const container = document.getElementById('studentsGrid');
    
    container.innerHTML = '';
    
    if (students.length === 0) {
        container.innerHTML = '<p class="loading">هیچ دانشجویی یافت نشد.</p>';
        return;
    }
    
    students.forEach(student => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-header">
                <h3 class="card-title">${student.name}</h3>
                <div class="card-actions">
                    <button class="btn btn-secondary edit-btn" data-id="${student._id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger delete-btn" data-id="${student._id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="card-content">
                <div class="card-info"><strong>شماره دانشجویی:</strong> ${student.studentId}</div>
                <div class="card-info"><strong>رشته:</strong> ${student.major}</div>
                <div class="card-info"><strong>ایمیل:</strong> ${student.email}</div>
                <div class="card-info"><strong>تاریخ ثبت:</strong> ${new Date(student.createdAt).toLocaleDateString('fa-IR')}</div>
            </div>
        `;
        container.appendChild(card);
        
        // اضافه کردن رویداد به دکمه‌های ویرایش و حذف
        card.querySelector('.edit-btn').addEventListener('click', () => editStudent(student));
        card.querySelector('.delete-btn').addEventListener('click', () => deleteStudent(student._id));
    });
}

// نمایش یادداشت‌ها
async function loadNotes() {
    try {
        // دریافت یادداشت‌ها از سرور
        const notes = await fetchData('notes');
        // دریافت المان محتوا برای نمایش یادداشت‌ها
        const container = document.getElementById('notesGrid');
        
        // پاک کردن محتوای قبلی
        container.innerHTML = '';
        
        // بررسی وجود یادداشت
        if (notes.length === 0) {
            container.innerHTML = '<p class="loading">هیچ یادداشتی یافت نشد.</p>';
            return;
        }
        
        // ایجاد کارت برای هر یادداشت
        notes.forEach(note => {
            const card = document.createElement('div');
            card.className = 'card';
            
            // ایجاد محتوای کارت یادداشت
            card.innerHTML = `
                <div class="card-header">
                    <h3 class="card-title">${note.title}</h3>
                    <div class="card-actions">
                        <button class="btn btn-secondary edit-btn" data-id="${note._id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger delete-btn" data-id="${note._id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="card-content">
                    <div class="card-info"><strong>محتوا:</strong> ${note.content.substring(0, 100)}${note.content.length > 100 ? '...' : ''}</div>
                    <div class="card-info"><strong>دانشجو:</strong> ${note.student ? (note.student.name || 'نامشخص') : 'نامشخص'}</div>
                    <div class="card-info"><strong>تاریخ ثبت:</strong> ${new Date(note.createdAt).toLocaleDateString('fa-IR')}</div>
                </div>
            `;
            
            // افزودن کارت به کانتینر
            container.appendChild(card);
            
            // اضافه کردن رویداد به دکمه‌های ویرایش و حذف
            card.querySelector('.edit-btn').addEventListener('click', () => editNote(note));
            card.querySelector('.delete-btn').addEventListener('click', () => deleteNote(note._id));
        });
    } catch (error) {
        console.error('خطا در بارگذاری یادداشت‌ها:', error);
        const container = document.getElementById('notesGrid');
        container.innerHTML = '<p class="loading">خطا در بارگذاری یادداشت‌ها. لطفاً صفحه را تازه کنید.</p>';
    }
}

// نمایش وظایف
async function loadTasks() {
    try {
        // دریافت وظایف از سرور
        const tasks = await fetchData('tasks');
        // دریافت المان محتوا برای نمایش وظایف
        const container = document.getElementById('tasksGrid');
        
        // پاک کردن محتوای قبلی
        container.innerHTML = '';
        
        // بررسی وجود وظیفه
        if (tasks.length === 0) {
            container.innerHTML = '<p class="loading">هیچ وظیفه‌ای یافت نشد.</p>';
            return;
        }
        
        // ایجاد کارت برای هر وظیفه
        tasks.forEach(task => {
            // تعیین کلاس وضعیت بر اساس اتمام وظیفه
            const statusClass = task.completed ? 'completed' : 'pending';
            const statusText = task.completed ? 'انجام‌شده' : 'در انتظار';
            const statusIcon = task.completed ? 'fa-check-circle' : 'fa-clock';
            
            const card = document.createElement('div');
            card.className = 'card';
            
            // ایجاد محتوای کارت وظیفه
            card.innerHTML = `
                <div class="card-header">
                    <h3 class="card-title">${task.title}</h3>
                    <div class="card-actions">
                        <button class="btn ${task.completed ? 'btn-secondary' : 'btn-primary'} status-btn" data-id="${task._id}">
                            <i class="fas ${task.completed ? 'fa-undo' : 'fa-check'}"></i>
                        </button>
                        <button class="btn btn-secondary edit-btn" data-id="${task._id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger delete-btn" data-id="${task._id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="card-content">
                    <div class="card-info"><strong>توضیحات:</strong> ${task.description.substring(0, 100)}${task.description.length > 100 ? '...' : ''}</div>
                    <div class="card-info"><strong>دانشجو:</strong> ${task.student ? (task.student.name || 'نامشخص') : 'نامشخص'}</div>
                    <div class="card-info">
                        <span class="task-status ${statusClass}">
                            <i class="fas ${statusIcon}"></i> ${statusText}
                        </span>
                    </div>
                    <div class="card-info"><strong>تاریخ ثبت:</strong> ${new Date(task.createdAt).toLocaleDateString('fa-IR')}</div>
                </div>
            `;
            
            // افزودن کارت به کانتینر
            container.appendChild(card);
            
            // اضافه کردن رویداد به دکمه‌های ویرایش، حذف و تغییر وضعیت
            card.querySelector('.edit-btn').addEventListener('click', () => editTask(task));
            card.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task._id));
            card.querySelector('.status-btn').addEventListener('click', () => toggleTask(task._id));
        });
    } catch (error) {
        console.error('خطا در بارگذاری وظایف:', error);
        const container = document.getElementById('tasksGrid');
        container.innerHTML = '<p class="loading">خطا در بارگذاری وظایف. لطفاً صفحه را تازه کنید.</p>';
    }
}

// تابع برای بارگذاری دانشجویان در select
async function loadStudentsForSelect(type) {
    try {
        const students = await fetchData('students');
        const selectElement = document.getElementById(`${type}Student`);
        
        if (!selectElement) {
            console.error(`Element with id ${type}Student not found`);
            return;
        }
        
        selectElement.innerHTML = '<option value="">انتخاب دانشجو...</option>';
        
        students.forEach(student => {
            const option = document.createElement('option');
            option.value = student._id;
            option.textContent = `${student.name} (${student.studentId})`;
            selectElement.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading students for select:', error);
    }
}

// توابع ویرایش
function editStudent(student) {
    // پر کردن فیلدها با اطلاعات دانشجو
    document.getElementById('name').value = student.name;
    document.getElementById('studentId').value = student.studentId;
    document.getElementById('major').value = student.major;
    document.getElementById('email').value = student.email;
    
    // تغییر عنوان مدال
    document.getElementById('modalTitle').textContent = 'ویرایش دانشجو';
    
    // تغییر عملکرد فرم
    const form = document.getElementById('modalForm');
    form.onsubmit = async (e) => {
        e.preventDefault();
        try {
            await updateData('students', student._id, {
                name: document.getElementById('name').value,
                studentId: document.getElementById('studentId').value,
                major: document.getElementById('major').value,
                email: document.getElementById('email').value
            });
            closeModal('student');
            loadStudents(); // بارگذاری مجدد لیست دانشجویان
        } catch (error) {
            alert('خطا در بروزرسانی دانشجو: ' + error.message);
        }
    };
    
    openModal('student');
}

async function editNote(note) {
    // تغییر عنوان مدال
    document.getElementById('noteModalTitle').textContent = 'ویرایش یادداشت';
    
    // ابتدا لیست دانشجویان را بارگذاری کنیم
    await loadStudentsForSelect('note');
    
    // پر کردن فیلدها با اطلاعات یادداشت
    document.getElementById('noteTitle').value = note.title;
    document.getElementById('noteContent').value = note.content;
    // اطمینان از اینکه student وجود دارد قبل از دسترسی به _id
    if (note.student) {
        document.getElementById('noteStudent').value = note.student._id;
    }
    
    // تغییر عملکرد فرم
    const form = document.getElementById('noteForm');
    form.onsubmit = async (e) => {
        e.preventDefault();
        try {
            await updateData('notes', note._id, {
                title: document.getElementById('noteTitle').value,
                content: document.getElementById('noteContent').value,
                student: document.getElementById('noteStudent').value
            });
            closeModal('note');
            loadNotes(); // بارگذاری مجدد لیست یادداشت‌ها
        } catch (error) {
            alert('خطا در بروزرسانی یادداشت: ' + error.message);
        }
    };
    
    openModal('note');
}

async function editTask(task) {
    // تغییر عنوان مدال
    document.getElementById('taskModalTitle').textContent = 'ویرایش وظیفه';
    
    // ابتدا لیست دانشجویان را بارگذاری کنیم
    await loadStudentsForSelect('task');
    
    // پر کردن فیلدها با اطلاعات وظیفه
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDescription').value = task.description;
    // اطمینان از اینکه student وجود دارد قبل از دسترسی به _id
    if (task.student) {
        document.getElementById('taskStudent').value = task.student._id;
    }
    document.getElementById('taskCompleted').checked = task.completed;
    
    // تغییر عملکرد فرم
    const form = document.getElementById('taskForm');
    form.onsubmit = async (e) => {
        e.preventDefault();
        try {
            await updateData('tasks', task._id, {
                title: document.getElementById('taskTitle').value,
                description: document.getElementById('taskDescription').value,
                student: document.getElementById('taskStudent').value,
                completed: document.getElementById('taskCompleted').checked
            });
            closeModal('task');
            loadTasks(); // بارگذاری مجدد لیست وظایف
        } catch (error) {
            alert('خطا در بروزرسانی وظیفه: ' + error.message);
        }
    };
    
    openModal('task');
}

// توابع حذف
async function deleteStudent(id) {
    if (confirm('آیا از حذف این دانشجو اطمینان دارید؟')) {
        try {
            await deleteData('students', id);
            loadStudents(); // بارگذاری مجدد لیست دانشجویان
        } catch (error) {
            alert('خطا در حذف دانشجو: ' + error.message);
        }
    }
}

async function deleteNote(id) {
    if (confirm('آیا از حذف این یادداشت اطمینان دارید؟')) {
        try {
            await deleteData('notes', id);
            loadNotes(); // بارگذاری مجدد لیست یادداشت‌ها
        } catch (error) {
            alert('خطا در حذف یادداشت: ' + error.message);
        }
    }
}

async function deleteTask(id) {
    if (confirm('آیا از حذف این وظیفه اطمینان دارید؟')) {
        try {
            await deleteData('tasks', id);
            loadTasks(); // بارگذاری مجدد لیست وظایف
        } catch (error) {
            alert('خطا در حذف وظیفه: ' + error.message);
        }
    }
}

// تغییر وضعیت وظیفه
async function toggleTask(id) {
    try {
        await toggleTaskStatus(id);
        loadTasks(); // بارگذاری مجدد لیست وظایف
    } catch (error) {
        alert('خطا در تغییر وضعیت وظیفه: ' + error.message);
    }
}

// ارسال فرم‌ها
// فرم افزودن/ویرایش دانشجو
document.getElementById('modalForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    try {
        await postData('students', {
            name: document.getElementById('name').value,
            studentId: document.getElementById('studentId').value,
            major: document.getElementById('major').value,
            email: document.getElementById('email').value
        });
        
        closeModal('student');
        await loadStudents(); // بارگذاری مجدد لیست دانشجویان
        this.reset(); // ریست کردن فرم
    } catch (error) {
        alert('خطا در افزودن دانشجو: ' + error.message);
    }
});

// فرم افزودن/ویرایش یادداشت
document.getElementById('noteForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // بررسی اینکه آیا دانشجویی انتخاب شده است یا خیر
    const studentId = document.getElementById('noteStudent').value;
    if (!studentId) {
        alert('لطفاً یک دانشجو را انتخاب کنید');
        return;
    }
    
    try {
        await postData('notes', {
            title: document.getElementById('noteTitle').value,
            content: document.getElementById('noteContent').value,
            student: studentId
        });
        
        closeModal('note');
        await loadNotes(); // بارگذاری مجدد لیست یادداشت‌ها
        this.reset(); // ریست کردن فرم
    } catch (error) {
        alert('خطا در افزودن یادداشت: ' + error.message);
    }
});

// فرم افزودن/ویرایش وظیفه
document.getElementById('taskForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // بررسی اینکه آیا دانشجویی انتخاب شده است یا خیر
    const studentId = document.getElementById('taskStudent').value;
    if (!studentId) {
        alert('لطفاً یک دانشجو را انتخاب کنید');
        return;
    }
    
    try {
        await postData('tasks', {
            title: document.getElementById('taskTitle').value,
            description: document.getElementById('taskDescription').value,
            student: studentId,
            completed: document.getElementById('taskCompleted').checked
        });
        
        closeModal('task');
        await loadTasks(); // بارگذاری مجدد لیست وظایف
        this.reset(); // ریست کردن فرم
    } catch (error) {
        alert('خطا در افزودن وظیفه: ' + error.message);
    }
});

// جستجو
document.getElementById('studentSearch').addEventListener('input', function() {
    // در نسخه واقعی، این تابع باید داده‌ها را فیلتر کند
    // برای این نمونه، فقط یک تابع ساده اضافه می‌کنیم
});

document.getElementById('noteSearch').addEventListener('input', function() {
    // در نسخه واقعی، این تابع باید داده‌ها را فیلتر کند
    // برای این نمونه، فقط یک تابع ساده اضافه می‌کنیم
});

document.getElementById('taskSearch').addEventListener('input', function() {
    // در نسخه واقعی، این تابع باید داده‌ها را فیلتر کند
    // برای این نمونه، فقط یک تابع ساده اضافه می‌کنیم
});

// بارگذاری اولیه داده‌ها
document.addEventListener('DOMContentLoaded', async function() {
    // بارگذاری داده‌های اولیه
    try {
        await loadStudents();
        await loadNotes();
        await loadTasks();
    } catch (error) {
        console.error('خطا در بارگذاری داده‌های اولیه:', error);
    }
    
    // بارگذاری اولیه دانشجوها برای select‌ها
    try {
        await loadStudentsForSelect('note');
        await loadStudentsForSelect('task');
    } catch (error) {
        console.error('خطا در بارگذاری لیست دانشجویان برای select‌ها:', error);
    }
});

// تازه‌سازی داده‌ها هر 30 ثانیه
setInterval(async () => {
    try {
        if (document.getElementById('students-section').classList.contains('active')) {
            await loadStudents();
        } else if (document.getElementById('notes-section').classList.contains('active')) {
            await loadNotes();
        } else if (document.getElementById('tasks-section').classList.contains('active')) {
            await loadTasks();
        }
    } catch (error) {
        console.error('خطا در تازه‌سازی داده‌ها:', error);
    }
}, 30000);