$(document).ready(function() {
    $("#add-btn").click(function() {
        let task = $("#task-input").val().trim();
        if(task !== "") {
            $("#task-list").append(`
                <div class="task-item">
                    <div>
                        <input type="checkbox">
                        <span>${task}</span>
                    </div>
                    <span class="delete">x</span>
                </div>
            `);
            $("#task-input").val("");
        }
    });

    $("#task-input").keypress(function(e) {
        if(e.which == 13) $("#add-btn").click();
    });

    $(document).on("click", ".delete", function() {
        $(this).closest(".task-item").fadeOut(300, function() {
            $(this).remove();
        });
    });

    $(document).on("change", "input[type='checkbox']", function() {
        $(this).closest(".task-item").toggleClass("completed");
    });
});