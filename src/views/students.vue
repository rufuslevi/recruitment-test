<template>
    <main>
        <button @click="toggleUpdate">Update</button>
        <!-- <input v-model="updateMode" @change="toggleUpdate" type="checkbox" /> -->
        <ul>
            <li v-for="item in students" :key="item">
                <div style="display: flex">
                    <div>{{ item.first_name }} {{ item.last_name }} :</div>
                    <div v-if="!updateMode">{{ item.grade }}</div>
                    <input
                        v-if="updateMode"
                        type="text"
                        size="1"
                        v-model="item.grade"
                    />
                </div>
            </li>
        </ul>
        <button @click="confirmUpdate" v-if="updateMode">Confirm</button>

        <p>Average of the group : {{ average }}</p>
    </main>
</template>

<script setup>
import { ref, onMounted } from "vue";

const students = ref([]);
let average = ref(0);
const updateMode = ref(false);
let studentsRef = [];

onMounted(() => {
    fetch(`http://localhost:8000/students`)
        .then((resp) => resp.json())
        .then((data) => {
            students.value = data.students;
            average.value = data.average;
            studentsRef = data.students;
        });
});

function toggleUpdate() {
    updateMode.value = !updateMode.value;
}

function confirmUpdate() {
    for (let i = 0; i < students.value.length; i++) {
        if (students.value[i].grade != studentsRef[i].grade) {
            fetch(`http://localhost:8000/grade`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: students.value[i].id,
                    student: students.value[i],
                }),
            });
        }
    }
    studentsRef = students.value;

    updateMode.value = false;
}
</script>
