# 커스텀 도구 창
> 반복 작업을 버튼 한 번으로 처리하는 나만의 창을 만든다.

## 활용할 수 있는 작업

- 선택한 게임오브젝트의 이름을 한꺼번에 바꾸기
- 게임오브젝트를 같은 간격으로 배치하기
- 연결이 빠진 항목 찾기
- 아이템 데이터를 한 창에서 관리하기

## 작성 방법

선택한 게임오브젝트의 이름과 간격을 정리하는 창이다. `Editor` 폴더에 둔다.

```csharp file
using UnityEditor;
using UnityEngine;

public class ArrangeWindow : EditorWindow
{
    private string baseName = "Enemy";
    private float spacing = 2f;

    [MenuItem("Tools/Arrange Window")]
    private static void Open()
    {
        GetWindow<ArrangeWindow>("정리 도구");
    }

    private void OnGUI()
    {
        baseName = EditorGUILayout.TextField("이름", baseName);
        spacing = EditorGUILayout.FloatField("간격", spacing);

        GameObject[] selected = Selection.gameObjects;
        EditorGUILayout.LabelField("선택한 게임오브젝트", selected.Length + "개");

        using (new EditorGUI.DisabledScope(selected.Length == 0))
        {
            if (GUILayout.Button("이름 바꾸기"))
            {
                Rename(selected);
            }
            if (GUILayout.Button("가로로 배치하기"))
            {
                Arrange(selected);
            }
        }
    }

    private void OnSelectionChange()
    {
        Repaint();
    }

    private void Rename(GameObject[] objects)
    {
        Undo.RecordObjects(objects, "Rename");

        for (int i = 0; i < objects.Length; i++)
        {
            objects[i].name = $"{baseName}_{i + 1}";
        }
    }

    private void Arrange(GameObject[] objects)
    {
        Vector3 start = objects[0].transform.position;

        for (int i = 0; i < objects.Length; i++)
        {
            Undo.RecordObject(objects[i].transform, "Arrange");
            objects[i].transform.position = start + Vector3.right * spacing * i;
        }
    }
}
```

| 부분 | 하는 일 |
|---|---|
| `[MenuItem("Tools/...")]` | 위쪽 메뉴에 항목을 추가한다 |
| `GetWindow` | 창을 연다. 이미 있으면 앞으로 가져온다 |
| `OnGUI` | 창을 그릴 때마다 실행된다. 입력칸과 버튼을 순서대로 적는다 |
| `Selection.gameObjects` | 지금 선택한 게임오브젝트들 |
| `Undo.RecordObject` | 바꾸기 **전에** 호출한다. `Ctrl + Z`가 된다 |
| `Repaint` | 창을 다시 그린다 |

메뉴에서 **Tools > Arrange Window**를 누르면 열린다.

## 연결이 빠진 항목 찾기

실수로 비워 둔 Inspector 항목을 찾아 준다.

```csharp file
using UnityEditor;
using UnityEngine;

public class EmptyFieldFinder
{
    [MenuItem("Tools/Find Empty Fields")]
    private static void Find()
    {
        MonoBehaviour[] scripts = Object.FindObjectsByType<MonoBehaviour>(
            FindObjectsInactive.Include, FindObjectsSortMode.None);

        foreach (MonoBehaviour script in scripts)
        {
            // Unity와 패키지의 스크립트는 건너뛴다
            if (script.GetType().Assembly.GetName().Name != "Assembly-CSharp")
            {
                continue;
            }

            SerializedProperty property = new SerializedObject(script).GetIterator();

            while (property.NextVisible(true))
            {
                if (property.propertyType == SerializedPropertyType.ObjectReference
                    && property.objectReferenceValue == null)
                {
                    Debug.LogWarning($"{script.name}의 {property.displayName}이(가) 비어 있다", script);
                }
            }
        }
        Debug.Log("검사 끝");
    }
}
```

경고를 누르면 해당 게임오브젝트가 표시된다. 일부러 비워 둔 항목도 함께 나오므로 확인하고 고친다.

## 주의할 점

- `Undo`를 빼면 한꺼번에 바꾼 것을 되돌릴 수 없다. 반드시 넣는다.
- 파일을 지우거나 바꾸는 도구는 실행하기 전에 커밋한다.
- 편집기 창은 게임의 화면이 아니다. 게임 안에서 보이는 것은 [커스텀 UI](ui-custom.html)로 만든다.
