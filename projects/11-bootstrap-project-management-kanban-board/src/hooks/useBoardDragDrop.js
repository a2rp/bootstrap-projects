import { useCallback } from "react";
import { boardColumns } from "../data/boardData.js";

export function useBoardDragDrop(moveTask) {
    const handleDragEnd = useCallback(
        (event) => {
            if (event.canceled) return;

            const sourceId = event.operation.source?.id;
            const targetId = event.operation.target?.id;
            const targetStatus = boardColumns.find(
                (column) => `column:${column.id}` === targetId,
            )?.id;

            if (typeof sourceId !== "string" || !targetStatus) return;

            moveTask(sourceId, targetStatus);
        },
        [moveTask],
    );

    return { handleDragEnd };
}
