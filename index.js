let myTask = [];
const taskName = document.getElementById('task-name');
const dateEl = document.getElementById('date-el');
const startTime = document.getElementById('taskStartTime');
const endTime = document.getElementById('taskEndTime');
const addDescription = document.getElementById('add-description');
const createTask = document.getElementById('create-task');
const taskList = document.getElementById('taskListContainer');


let taskMemoryList = localStorage.getItem('savedTasks');
if(taskMemoryList){
    myTask = JSON.parse(taskMemoryList);
    renderTask()
}

if(createTask){
createTask.addEventListener('click', function(){
    if(taskName.value.trim() === '' || dateEl.value === '' || startTime.value === '' || endTime.value === '' || addDescription.value.trim() === ''){
        return;
    }


    myTask.push({
        name: taskName.value,
        date: dateEl.value,
        start: startTime.value,
        end: endTime.value,
        description: addDescription.value

    })

    taskName.value = '';
    dateEl.value = '';
    startTime.value = '';
    endTime.value = ''
    addDescription.value = ''
    localStorage.setItem('savedTasks', JSON.stringify(myTask))
    renderTask()
    
})
}

function renderTask(){
  const taskList = document.getElementById('taskListContainer');
  if (!taskList) {
        return; 
    }
    let listItem = '';
    for ( let i = 0; i < myTask.length; i++){
       listItem += `
  <div class="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-lg hover:border-zinc-700 transition-all mb-4">
    
    <!-- TOP ROW: Time & Action Buttons -->
    <div class="flex justify-between items-center mb-5">
      <span class="text-sm font-medium text-zinc-400">
        Wed • ${myTask[i].start} - ${myTask[i].end}
      </span>
      
      <!-- The new Edit & Delete Button Group -->
      <div class="flex gap-2">
        <button onclick="editTask(${i})" class="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center text-blue-400 hover:bg-blue-500 hover:text-white transition-colors text-sm" title="Edit Task">
          ✎
        </button>
        <button onclick="deleteTask(${i})" class="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center text-red-400 hover:bg-red-500 hover:text-white transition-colors text-sm" title="Delete Task">
          ✕
        </button>
      </div>
    </div>

    <!-- MIDDLE ROW: Icon & Title -->
    <div class="flex gap-4 items-center mb-5">
      <div class="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold text-xl border border-orange-500/20">
        ${myTask[i].name.charAt(0).toUpperCase()}
      </div>
      <div>
        <h3 class="font-bold text-lg text-white tracking-wide">${myTask[i].name}</h3>
        <p class="text-sm text-zinc-400 line-clamp-1 mt-0.5">${myTask[i].description}</p>
      </div>
    </div>

    <!-- BOTTOM ROW: Tags & Tracked Time -->
    <div class="flex justify-between items-center mt-6">
      <div class="flex gap-2">
        <span class="text-xs px-3 py-1.5 bg-black/50 border border-zinc-800 rounded-md text-zinc-300 font-medium">design</span>
        <span class="text-xs px-3 py-1.5 bg-black/50 border border-zinc-800 rounded-md text-zinc-300 font-medium">focus</span>
      </div>
      
      <div class="text-sm text-zinc-500 flex items-center gap-1 font-mono bg-black/30 px-3 py-1 rounded-md">
        ⏱ 00:00:00
      </div>
    </div>

  </div>
`;
        
    }
    taskList.innerHTML = listItem
    
}

function deleteTask(indexToDelete){
    if(indexToDelete >= 0 && indexToDelete < myTask.length){
        myTask.splice(indexToDelete, 1);
         localStorage.setItem('savedTasks', JSON.stringify(myTask));
        renderTask();
    }
}

// ==========================================
// EDIT TASK FUNCTION
// ==========================================
function editTask(index) {
    // 1. Pop up a box asking for a new name. It pre-fills with the current name!
    let newName = prompt("Edit Task Name:", myTask[index].name);
    
    // 2. Check if they actually typed something (and didn't just hit Cancel)
    if (newName !== null && newName.trim() !== "") {
        
        // 3. Update the specific task in the array
        myTask[index].name = newName;
        
        // 4. Save to memory and refresh the screen
        localStorage.setItem('savedTasks', JSON.stringify(myTask));
        renderTask();
    }
}
