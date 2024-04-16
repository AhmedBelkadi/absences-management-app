@extends("layouts.professeur_layout")

@section( "prof-dashboard-active" , "active" )

@section("main")

    <x-sidebar />

    <div class="row" id="timerAndQR">
        <div class="col-12">
            <div class="d-flex align-items-center justify-content-around" id="timerAndQRContent">
                <div id="timer" class="text-primary fw-bold" style="font-size: 90px">00:00</div>
                {!! $qrCode !!}
            </div>
        </div>
    </div>

    <div class="row">
        <div class="col-12">
            <form id="absenceForm" action="{{ route('mark.absences') }}" method="POST">
                @csrf
                <div class="d-grid gap-2 d-md-flex justify-content-md-start mb-3">
                    <button id="markAbsencesBtn" type="submit" class="btn btn-danger">Mark Absences</button>
                    <div id="loadingSpinner" class="spinner-border text-primary d-none" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                </div>
                <input type="hidden" name="id_seance" value="{{$seance->id}}">

                <div class="table-responsive">
                    <table class="table table-bordered">
                        <thead>
                        <tr>
                            <th class="text-center">Name</th>
                            <th class="text-center">CIN</th>
                            <th class="text-center">Apogee</th>
                            <th class="text-center">CNE</th>
                            <th class="text-center">Absent</th>
                        </tr>
                        </thead>
                        <tbody id="etdsElm">

                        </tbody>
                    </table>
                </div>
            </form>
            <div id="errorMessage" class="alert alert-danger mt-3 d-none" role="alert">
                Error fetching data. Please try again.
            </div>
        </div>
    </div>

@endsection

@section("scripts")
    <script>
        const url = "http://100.91.225.254:8000/api/getNotScannedStudents/{{$seance->id}}";
        const etdsElm = document.querySelector("#etdsElm");
        let etudiants = [];
        let elapsedTime = 0;
        let isTimeExpired = false;
        const timerDisplay = document.getElementById("timer");
        const absenceForm = document.getElementById("absenceForm");
        const markAbsencesBtn = document.getElementById("markAbsencesBtn");
        const loadingSpinner = document.getElementById("loadingSpinner");
        const errorMessage = document.getElementById("errorMessage");
        const timerAndQR = document.getElementById("timerAndQR");
        const timerAndQRContent = document.getElementById("timerAndQRContent");

        function showLoadingSpinner() {
            loadingSpinner.classList.remove("d-none");
            markAbsencesBtn.setAttribute("disabled", "disabled");
        }

        function hideLoadingSpinner() {
            loadingSpinner.classList.add("d-none");
            markAbsencesBtn.removeAttribute("disabled");
        }

        function showError() {
            errorMessage.classList.remove("d-none");
        }

        function hideTimerAndQR() {
            timerAndQRContent.classList.add("fade-out");
            setTimeout(() => {
                timerAndQR.classList.add("d-none");
            }, 500); // Adjust the delay according to your animation duration
        }

        fetch(url)
            .then(response => response.json())
            .then(data => {
                etudiants = data.expectedStudents;
                displayExpectedStudents(etudiants);
            })
            .catch(error => {
                console.error('Error:', error);
                showError();
            });

        const f = setInterval(() => {
            elapsedTime += 1000;
            if (elapsedTime >= 60 * 1000) {
                clearInterval(f);
                isTimeExpired = true;
                hideTimerAndQR();
            }
            if (!isTimeExpired) {
                fetch(url)
                    .then(response => response.json())
                    .then(data => {
                        markAbsentStudents(data.notScannedStudents);
                        hideLoadingSpinner();
                    })
                    .catch(error => {
                        console.error('Error:', error);
                        showError();
                    });
            }
            const minutes = Math.floor(elapsedTime / 60000);
            const seconds = ((elapsedTime % 60000) / 1000).toFixed(0);
            timerDisplay.textContent = `${minutes}:${(seconds < 10 ? '0' : '')}${seconds}`;
        }, 1000);

        function markAbsentStudents(notScannedStudents) {
            const checkboxes = document.querySelectorAll('input[name="absent_students[]"]');
            checkboxes.forEach(checkbox => {
                const studentId = parseInt(checkbox.value);
                const isNotScanned = notScannedStudents.some(student => student.id === studentId);
                checkbox.checked = isNotScanned;
            });
        }

        function displayExpectedStudents(etds) {
            etdsElm.innerHTML = "";
            etds.forEach(({ id, cne, apogee, cin, name }) => {
                etdsElm.innerHTML += `<tr>
                <td class="text-center">${name}</td>
                <td class="text-center">${cin}</td>
                <td class="text-center">${apogee}</td>
                <td class="text-center">${cne}</td>
                <td class="text-center">
                    <input type="checkbox" class="form-check-input" name="absent_students[]" value="${id}">
                </td>
            </tr>`;
            });
        }
    </script>
    <style>
        .fade-out {
            animation: fadeOut 0.5s ease-in-out forwards;
        }

        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
    </style>
@endsection

