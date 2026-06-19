const cl = console.log;

const BASE_URL = 'https://jsonplaceholder.typicode.com'

const COMMENTS_URL = `${BASE_URL}/comments`



const CommentContainer = document.getElementById('CommentContainer');
const nameControl = document.getElementById('name');
const commentControl = document.getElementById('comment');
const emailControl = document.getElementById('email');
const postIdControl = document.getElementById('postId');
const commentForm = document.getElementById('commentForm');
const Uptbtn = document.getElementById('Uptbtn');
const Addbtn = document.getElementById('Addbtn');
const spinner = document.getElementById('spinner');


function snackbar(mes,icon){
    Swal.fire({
        title : mes,
        icon : icon,
        timer : 3000
    })
};

function CreateComments(arr){
    let result = ''
    arr.forEach(c => {
        result += `
        <div class="col-md-4 mb-3" id='${c.id}'>
                <div class="card h-100">
                    <div class="card-header">
                        <h3>${c.name}</h3>
                    </div>

                    <div class="card-body">
                        <p>${c.body}</p>
                        <h6>${c.email}</h6>
                    </div>

                    <div class="card-footer d-flex justify-content-between">
                        <button onclick='onEdit(this)' class="btn btn-outline-primary btn-sm">Edit</button>
                        <button onclick='onRemove(this)' class="btn btn-outline-danger btn-sm">Delete</button>
                    </div>
                </div>
        </div>
        `
        CommentContainer.innerHTML = result;
    });
}


function fetchComment(){
    let xhr = new XMLHttpRequest()

    xhr.open('GET', COMMENTS_URL)

    xhr.send(null)

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)
            CreateComments(res)
        }
    }
}
fetchComment();



function onCommentCreate(eve){
    spinner.classList.remove('d-none')

    eve.preventDefault();

    let New_Obj = {
        name : nameControl.value,
        email : emailControl.value,
        body : commentControl.value,
        postId : postIdControl.value
    }

    let xhr = new XMLHttpRequest()

    xhr.open('POST', COMMENTS_URL)

    xhr.send(JSON.stringify(New_Obj))

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)
            
            let col = document.createElement('div')
            col.className = "col-md-4 mb-3"
            col.id = res.id 

            col.innerHTML = `
            <div class="card h-100">
                    <div class="card-header">
                        <h3>${New_Obj.name}</h3>
                    </div>

                    <div class="card-body">
                        <p>${New_Obj.body}</p>
                        <h6>${New_Obj.email}</h6>
                    </div>

                    <div class="card-footer d-flex justify-content-between">
                        <button onclick='onEdit(this)' class="btn btn-outline-primary btn-sm">Edit</button>
                        <button onclick='onRemove(this)' class="btn btn-outline-danger btn-sm">Delete</button>
                    </div>
            </div>
            `
            commentForm.reset();
            CommentContainer.prepend(col);

            snackbar(`New Comment Added successfully !!!`, 'success')
        }else{
            snackbar('Something went wrong', 'error')
        }
        spinner.classList.add('d-none')
    }
}

function onEdit(eve){
    spinner.classList.remove('d-none')

    let Edit_ID = eve.closest('.col-md-4').id
    localStorage.setItem('Edit_ID', Edit_ID)
    
    let Edit_URL = `${BASE_URL}/comments/${Edit_ID}`

    let xhr = new XMLHttpRequest()

    xhr.open('GET', Edit_URL)

    xhr.send(null)

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)

            nameControl.value = res.name
            emailControl.value = res.email
            commentControl.value = res.body
            postIdControl.value = res.postId

            Addbtn.classList.add('d-none');
            Uptbtn.classList.remove('d-none');

            commentForm.scrollIntoView({
            behavior : 'smooth',
            block : 'start',
            top : 0
            });
        }else{
            snackbar('Something went wrong', 'error')
        }
        spinner.classList.add('d-none')
    }
}


function onUpdate(){
    spinner.classList.remove('d-none')

    let Update_ID = localStorage.getItem('Edit_ID');

    let Update_URL = `${BASE_URL}/comments/${Update_ID}`

    let Update_obj = {
        name : nameControl.value,
        email : emailControl.value,
        body : commentControl.value,
        postId : postIdControl.value,
        id : Update_ID
    }

    let xhr = new XMLHttpRequest();

    xhr.open('PATCH', Update_URL);

    xhr.send(JSON.stringify(Update_obj));

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)

            let col = document.getElementById(Update_ID)
            let h3 = col.querySelector('.card-header h3')
            h3.innerText = Update_obj.name
            let p = col.querySelector('.card-body p')
            p.innerText = Update_obj.body
            let h6 = col.querySelector('.card-body h6')
            h6.innerText = Update_obj.email

            commentForm.reset();
            Addbtn.classList.remove('d-none');
            Uptbtn.classList.add('d-none');

            snackbar(`Comment updated successfully !!!`, 'success')
        }else{
            snackbar('Something went wrong', 'error')
        }
        spinner.classList.add('d-none')
    }
}


function onRemove(eve){
  Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
    if (result.isConfirmed) {
    spinner.classList.remove('d-none')

        let DELETE_ID = eve.closest('.col-md-4').id

        let DELETE_URL = `${BASE_URL}/comments/${DELETE_ID}`

        let xhr = new XMLHttpRequest()

        xhr.open('DELETE', DELETE_URL)

        xhr.send(null)

        xhr.onload = function(){
            if(xhr.status >= 200 && xhr.status <= 299){
                let res = JSON.parse(xhr.response)
                eve.closest('.col-md-4').remove()

                snackbar('Comment Deleted Successfully..', 'success')
            }else{
                snackbar('Something went wrong', 'error')
            }
            spinner.classList.add('d-none')
        }
    }
});
}







commentForm.addEventListener('submit', onCommentCreate);
Uptbtn.addEventListener('click', onUpdate);