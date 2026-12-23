# 커스텀 Inspector
> Inspector에 버튼, 경고, 조건별 항목을 직접 추가한다.

## 준비

`Assets` 안에 이름이 정확히 `Editor`인 폴더를 만든다. **편집기 코드는 반드시 이 폴더에 둔다.** 다른 곳에 두면 실행 파일을 만들 때 오류가 난다.

## 1. 버튼과 경고 추가

대상 스크립트다. 일반 폴더에 둔다.

```csharp file spawnarea
using UnityEngine;

public class SpawnArea : MonoBehaviour
{
    [SerializeField] private GameObject prefab;
    [SerializeField] private bool useLimit;
    [SerializeField] private int limit = 10;
    [SerializeField] private float radius = 3f;

    public float Radius => radius;

    public Vector3 GetRandomPosition()
    {
        return transform.position + (Vector3)(Random.insideUnitCircle * radius);
    }
}
```

편집기 스크립트다. `Editor` 폴더에 둔다.

```csharp file spawnarea
using UnityEditor;
using UnityEngine;

[CustomEditor(typeof(SpawnArea))]
public class SpawnAreaEditor : Editor
{
    public override void OnInspectorGUI()
    {
        serializedObject.Update();

        SerializedProperty prefab = serializedObject.FindProperty("prefab");
        SerializedProperty useLimit = serializedObject.FindProperty("useLimit");

        EditorGUILayout.PropertyField(prefab);

        if (prefab.objectReferenceValue == null)
        {
            EditorGUILayout.HelpBox("생성할 프리팹을 연결해야 한다.", MessageType.Warning);
        }

        EditorGUILayout.PropertyField(serializedObject.FindProperty("radius"));
        EditorGUILayout.PropertyField(useLimit);

        if (useLimit.boolValue)
        {
            EditorGUILayout.PropertyField(serializedObject.FindProperty("limit"));
        }

        serializedObject.ApplyModifiedProperties();

        SpawnArea area = (SpawnArea)target;

        using (new EditorGUI.DisabledScope(prefab.objectReferenceValue == null))
        {
            if (GUILayout.Button("하나 배치하기"))
            {
                GameObject created = (GameObject)PrefabUtility.InstantiatePrefab(prefab.objectReferenceValue);
                created.transform.position = area.GetRandomPosition();
                Undo.RegisterCreatedObjectUndo(created, "Spawn");
            }
        }
    }
}
```

| 부분 | 하는 일 |
|---|---|
| `[CustomEditor(typeof(SpawnArea))]` | SpawnArea의 Inspector를 이 코드로 그린다 |
| `OnInspectorGUI` | Inspector를 그릴 때마다 실행된다 |
| `serializedObject` | 편집 중인 데이터. 되돌리기와 저장을 자동으로 처리한다 |
| `FindProperty("이름")` | 변수를 이름으로 찾는다. 철자가 다르면 비어 있다 |
| `ApplyModifiedProperties` | 바꾼 값을 적용한다 |
| `target` | 지금 선택한 대상 |
| `DisabledScope` | 조건이 참이면 안쪽을 누를 수 없게 한다 |
| `Undo` | `Ctrl + Z`로 되돌릴 수 있게 한다 |

기본 모양은 그대로 두고 버튼만 추가하려면 앞부분을 모두 지우고 `DrawDefaultInspector();` 한 줄만 적으면 된다.

## 2. 다시 쓰는 설정 만들기

`[ReadOnly]`를 직접 만들어 본다. Inspector에 보이지만 고칠 수 없는 항목이 된다.

```csharp file readonly
using UnityEngine;

public class ReadOnlyAttribute : PropertyAttribute
{
}

public class SpeedMeter : MonoBehaviour
{
    [SerializeField, ReadOnly] private float currentSpeed;

    private Vector3 before;

    private void Start()
    {
        before = transform.position;
    }

    private void Update()
    {
        if (Time.deltaTime > 0f)
        {
            currentSpeed = Vector3.Distance(before, transform.position) / Time.deltaTime;
        }
        before = transform.position;
    }
}
```

```csharp file readonly
using UnityEditor;
using UnityEngine;

[CustomPropertyDrawer(typeof(ReadOnlyAttribute))]
public class ReadOnlyDrawer : PropertyDrawer
{
    public override void OnGUI(Rect position, SerializedProperty property, GUIContent label)
    {
        using (new EditorGUI.DisabledScope(true))
        {
            EditorGUI.PropertyField(position, property, label, true);
        }
    }

    public override float GetPropertyHeight(SerializedProperty property, GUIContent label)
    {
        return EditorGUI.GetPropertyHeight(property, label, true);
    }
}
```

`ReadOnlyAttribute`와 `SpeedMeter`는 일반 폴더, `ReadOnlyDrawer`는 `Editor` 폴더에 둔다. 한 번 만들면 모든 스크립트에서 `[ReadOnly]`를 쓸 수 있다.

## 3. 장면에 범위 그리기

`Gizmos`는 Scene 창에만 보이는 보조선이다. 완성된 게임에는 나오지 않으며 `Editor` 폴더에 둘 필요도 없다.

```csharp file
using UnityEngine;

public class RangeView : MonoBehaviour
{
    [SerializeField] private float range = 3f;

    private void OnDrawGizmosSelected()
    {
        Gizmos.color = Color.yellow;
        Gizmos.DrawWireSphere(transform.position, range);
    }
}
```

감지 범위, 공격 범위, 생성 범위를 숫자가 아니라 눈으로 조절할 수 있다. **가장 적은 코드로 효과가 큰 편집기 기능이다.**

## 방법 비교

| 방법 | 드는 노력 | 추천 상황 |
|---|---|---|
| [설정 한 줄](editor-attribute.html) | 아주 적음 | 항상 먼저 |
| Gizmos | 적음 | 거리, 범위, 경로 |
| CustomEditor | 보통 | 특정 스크립트에 버튼이나 조건 표시 |
| PropertyDrawer | 보통 | 여러 스크립트에서 같은 모양을 쓸 때 |
| [EditorWindow](editor-window.html) | 많음 | 대량 작업, 데이터 관리 |

## 주의할 점

- `target`의 값을 직접 바꾸면 저장되지 않거나 되돌릴 수 없다. `serializedObject`를 쓴다.
- 직접 세 번 이상 반복한 작업만 도구로 만든다. 도구 만드는 시간이 더 길 수 있다.
