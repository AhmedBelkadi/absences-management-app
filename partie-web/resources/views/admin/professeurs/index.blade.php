@extends("layouts.index")

@section( "professeurs-active" , "active" )


@section("main")
<div class="container-xxl flex-grow-1 container-p-y">

    @include('admin.professeurs.create')
    @php $openModal = request()->query('openModal');@endphp

    <div class="btn-group">
        <button type="button" class="btn btn-warning dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
            <i class="bx bx-export me-sm-1"></i>exporter
        </button>
        <ul class="dropdown-menu">
            <li>
                <form  class="dropdown-item d-flex align-items-center" method="GET" action="{{route("professeurs.exporter")}}" >
                    <button class="dropdown-item p-0" type="submit"><i class="bx bx-file me-2"></i>csv</button>
                </form>
            </li>
            <li>
                <form  class="dropdown-item d-flex align-items-center" method="GET" action="{{ route("professeurs.exporter.pdf") }}" target="__blank" >
                    <button class="dropdown-item p-0" type="submit"><i class="bx bxs-file-pdf me-2"></i>pdf</button>
                </form>
            </li>

        </ul>
    </div>

    <form method="post" class=" row mt-3" style="padding-left: 13px;padding-right: 2px" action="{{ route('professeurs.search') }}">
        @csrf
        <div class="row px-0  " >
            <div class=" col-11 ">
                <input type="text" name="cin" id="cin" class="form-control " placeholder="Enter CIN" >
                @error("cin")
                <span class="text-danger" >{{$message}}</span>
                @enderror
            </div>
            <div class=" col-1 pe-0">
                <button type="submit" class="btn btn-primary w-100"><i class='bx bx-search-alt'></i></button>
            </div>
        </div>
    </form>

        <div class=" mt-3 card">

            <div class="table-responsive text-nowrap">
                <table class="table table-hover ">
                    <thead>

                    <tr>
                        <th class="text-center text-primary" >Name</th>
                        <th class="text-center text-primary" >CIN</th>
                        <th class="text-center text-primary" >Email</th>
                        <th class="text-center text-primary" >Tele</th>
                        <th class="text-center text-primary" >Adresse</th>
                        <th  class="text-center text-primary"  >Actions</th>
                    </tr>
                    </thead>
                    <tbody class="table-border-bottom-0">
                    @foreach( $professeurs as $professeur )
                        <tr>
                            <td class="text-center text-primary" >{{$professeur->user->name}}</td>
                            <td class="text-center text-primary" >{{$professeur->user->cin}}</td>
                            <td class="text-center text-primary" >{{$professeur->user->email}}</td>
                            <td class="text-center text-primary" >{{$professeur->user->tele}}</td>
                            <td class="text-center text-primary" >{{$professeur->user->adresse}}</td>

                            <td class="text-center text-primary" >
                                <button type="button" class="btn btn-success text-white" data-bs-toggle="modal" data-bs-target="#editModal{{$professeur->id}}">
                                    <i class="menu-icon tf-icons bx bx-pencil"></i>
                                </button>
                                @include('admin.professeurs.edit')
                                <button type="button" class="btn btn-danger text-white" data-bs-toggle="modal" data-bs-target="#basiModal{{$professeur->id}}">
                                    <i class="menu-icon tf-icons bx bx-trash"></i>
                                </button>
                                @include('admin.professeurs.delete')
                            </td>
                        </tr>
                    @endforeach
                    </tbody>
                </table>
            </div>
        </div>
</div>

@endsection
@section( "scripts" )
<script>
    window.addEventListener('load', function() {
        var urlParams = new URLSearchParams(window.location.search);
        var openModal = urlParams.get('openModal');
        if (openModal) {
            var modal = document.getElementById('professeursModal');
            var bootstrapModal = new bootstrap.Modal(modal);
            bootstrapModal.show();
        }
    });
</script>
@endsection











