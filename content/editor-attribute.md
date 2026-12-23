# Inspector 꾸미기
> 설정 한 줄로 Inspector를 보기 쉽고 실수하기 어렵게 만든다.

## 자주 쓰는 설정

모두 변수 앞에 대괄호로 적는다. 별도의 편집기 코드가 필요 없다.

```csharp file
using UnityEngine;

[RequireComponent(typeof(Rigidbody2D))]
public class MonsterSettings : MonoBehaviour
{
    [Header("기본 능력")]
    [SerializeField, Min(1)] private int maxHp = 10;
    [SerializeField, Range(0f, 10f)] private float speed = 2f;

    [Header("공격")]
    [Tooltip("이 거리 안에 들어오면 공격한다")]
    [SerializeField] private float attackRange = 1.5f;

    [Space(12)]
    [SerializeField, TextArea(2, 5)] private string memo;

    [HideInInspector] public int spawnIndex;

    private void OnValidate()
    {
        attackRange = Mathf.Max(attackRange, 0f);
    }

    [ContextMenu("능력치 출력")]
    private void PrintStatus()
    {
        Debug.Log($"체력 {maxHp}, 속도 {speed}, 범위 {attackRange}, 메모 {memo}");
    }
}
```

| 설정 | 하는 일 | 쓰는 이유 |
|---|---|---|
| `[Header("제목")]` | 항목 위에 제목을 단다 | 항목이 5개를 넘으면 묶어 준다 |
| `[Range(최소, 최대)]` | 막대로 조절한다 | 범위를 벗어난 값을 막는다 |
| `[Min(1)]` | 최솟값을 정한다 | 0이나 음수를 막는다 |
| `[Tooltip("설명")]` | 마우스를 올리면 설명이 나온다 | 뜻을 잊지 않게 한다 |
| `[TextArea]` | 여러 줄 입력칸으로 바꾼다 | 대사, 메모 |
| `[Space]` | 간격을 띄운다 | 구분 |
| `[HideInInspector]` | `public`이지만 숨긴다 | 코드에서만 쓰는 값 |
| `[RequireComponent]` | 필요한 컴포넌트를 함께 붙인다 | 빠뜨리는 실수를 막는다 |
| `[ContextMenu("이름")]` | 컴포넌트의 점 세 개 메뉴에 함수를 넣는다 | 실행 버튼 없이 시험한다 |

`OnValidate`는 Inspector에서 값을 바꿀 때마다 실행되는 함수다. 잘못된 값을 바로잡는 데 쓴다.

## 데이터 묶어서 보여 주기

```csharp file
using System;
using System.Collections.Generic;
using UnityEngine;

[Serializable]
public class WaveInfo
{
    public string title;
    [Min(1)] public int enemyCount = 5;
    public float interval = 1f;
}

public class WaveSettings : MonoBehaviour
{
    [SerializeField] private List<WaveInfo> waves = new List<WaveInfo>();

    private void Start()
    {
        foreach (WaveInfo wave in waves)
        {
            Debug.Log($"{wave.title}: {wave.enemyCount}마리");
        }
    }
}
```

`[Serializable]`을 붙인 클래스는 Inspector에서 펼쳐 편집할 수 있다. 리스트에서는 순서도 끌어서 바꾼다.

## 어디까지 꾸밀까

1. 이 페이지의 설정으로 되는가? 여기서 끝낸다.
2. 버튼이나 조건별 표시가 필요한가? [커스텀 Inspector](editor-inspector.html)
3. 여러 파일을 한꺼번에 다루는가? [도구 창](editor-window.html)
